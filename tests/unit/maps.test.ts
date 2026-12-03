// "Open in Maps" lands on the venue, named — not on a pair of numbers (#8; Tatiana and
// Alex, 19 Oct 2026). W2 and the app's A8 both take the link from venueDirections.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { venueDirections } from "../../src/public/map.ts";

const query = (url: string | null) => (url ? new URL(url).searchParams.get("query") : null);
const venue = { name: "The Opera House", address: "735 Queen St. E., Toronto, M4M 1H1", latitude: 43.659, longitude: -79.349 };

describe("Open in Maps goes to the venue (#8)", () => {
  it("MP01 Google searches the venue's name and street address, so the pin reads as the place", () => {
    assert.equal(query(venueDirections(venue)), "The Opera House, 735 Queen St. E., Toronto, M4M 1H1");
  });

  it("MP02 never the coordinates when there is an address — the numbers Tatiana was shown", () => {
    assert.doesNotMatch(query(venueDirections(venue)) ?? "", /^-?\d+\.\d+,-?\d+\.\d+$/);
  });

  it("MP03 no address (or only spaces): the coordinates, which are at least the right place", () => {
    assert.equal(query(venueDirections({ ...venue, address: null })), "43.659,-79.349");
    assert.equal(query(venueDirections({ ...venue, address: "  " })), "43.659,-79.349");
  });

  it("MP04 no coordinates: no link, as before", () => {
    assert.equal(venueDirections({ ...venue, latitude: null }), null);
  });
});

// F9 (Build 23 walk): on an iPhone "Open in Maps" listed every Drake Hotel. Apple read the old
// link's `q` as a search. The place link is one pin: the coordinate is the place, the name its
// label. The web pages and the app both take it from appleMapsPlace.
describe("Open in Maps on Apple is one pin (F9)", async () => {
  const { appleMapsPlace } = await import("../../packages/shared/src/copy.ts");
  const { readFileSync } = await import("node:fs");
  it("MP05 the Apple link is the place link: coordinate and name, and no search query", () => {
    const u = new URL(appleMapsPlace("The Drake Hotel", 43.643, -79.425));
    assert.equal(u.origin + u.pathname, "https://maps.apple.com/place");
    assert.equal(u.searchParams.get("coordinate"), "43.643,-79.425");
    assert.equal(u.searchParams.get("name"), "The Drake Hotel");
    assert.equal(u.searchParams.get("q"), null, "a q is a search, and a search lists every branch");
  });
  it("MP06 W2 and W3 hand the page script the shared link (data-apple), never ll + q; the app on iOS opens the same", () => {
    const pages = readFileSync("src/public/pages.ts", "utf8");
    assert.match(pages, /m\[k\]\.href=m\[k\]\.getAttribute\("data-apple"\)/, "the page script builds its own Apple link");
    assert.doesNotMatch(pages, /maps\.apple\.com\/\?ll=|data-q=/, "the old searching Apple link is back");
    assert.equal(pages.match(/\$\{appleAttr\(v\)\}/g)?.length, 2, "W2's caption and W3's button do not both carry the Apple link");
    assert.match(pages, /openInAppleMaps: v\.latitude === null \|\| v\.longitude === null \? null : appleMapsPlace\(/, "the app is not handed the Apple link");
    const app = readFileSync("app/src/app/(tabs)/crowd/[slug].tsx", "utf8");
    assert.match(app, /Platform\.OS === "ios" && view\.facts!\.map!\.openInAppleMaps/, "the app on iOS does not open the Apple link");
  });
  it("MP07 'Spots nearby' is hidden while empty (F8): neither W2 nor A9 draws it", () => {
    const pages = readFileSync("src/public/pages.ts", "utf8");
    const app = readFileSync("app/src/app/(tabs)/crowd/[slug].tsx", "utf8");
    assert.match(pages, /function w2|export async function w2/, "MP07 cannot find W2");
    assert.doesNotMatch(pages, /spotsNearby\(|class="nearby"/, "W2 draws the empty Spots nearby");
    assert.doesNotMatch(app, /CROWD_PAGE_COPY\.spotsNearby|nothingNearby/, "A9 draws the empty Spots nearby");
  });
});
