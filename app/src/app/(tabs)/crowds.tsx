// A5 — Home: the Crowds tab (M3.3c; Alex, 6 Oct 2026).
//
// **F6 (Build 23 walk): while Toronto is the only live city, nobody picks it.** Crowds opens on
// Toronto's events: this tab IS the live city's list (city/[slug].tsx's CityList), on the app
// and on the web alike, and W1 never asked. The picker it replaced (four cities, three "Coming
// soon") asked the same question every visit with one possible answer. When a second city goes
// live, liveCity() throws and this tab needs the decision W1 does (most likely: the city you
// were last in, remembered).
//
// At the foot of the list, setting up a profile now — optional (UI pass 1, 022). Skipped,
// nothing changes: the pin-time prompt (A27) still asks for what it needs. Offered only to
// someone without a permanent account, and it goes to the same sign-in Profile's own "Set up
// your profile" uses.
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { liveCity } from "@pind/shared";
import { ProfileOffer } from "@/components/ProfileOffer";
import { readProfile } from "@/lib/profile";
import { CityList } from "./city/[slug]";

export default function Home() {
  const router = useRouter();
  const [offerProfile, setOfferProfile] = useState(false);

  // Re-read on every visit: someone who set up their profile and came back should not
  // be offered it again.
  useFocusEffect(
    useCallback(() => {
      let live = true;
      readProfile()
        .then((p) => live && setOfferProfile(!p.permanent))
        // No session yet is someone who has not started: offer it. A failure to read is
        // not a reason to hide an optional button — tapping it goes to sign-in either way.
        .catch(() => live && setOfferProfile(true));
      return () => {
        live = false;
      };
    }, []),
  );

  return <CityList slug={liveCity().slug} footer={offerProfile ? <ProfileOffer onSetUp={() => router.push("/sign-in")} /> : null} />;
}
