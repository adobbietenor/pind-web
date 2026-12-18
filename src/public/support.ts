// /support — the App Store's support URL (18 Dec 2026). Plain: a short FAQ and one
// address. In `run_worker_first` (wrangler.jsonc) with this commit, or the app would
// answer it with a 200 (K05). Everything here is said as the product works today; the
// safety lines are SAFETY_COPY, never retyped.

import { PRIVACY_CONTACT, SAFETY_COPY } from "@pind/shared";
import { DOT, escape, header, page } from "./layout";

const MAIL = `<a href="mailto:${PRIVACY_CONTACT}">${PRIVACY_CONTACT}</a>`;

export function support(): Response {
  return page(
    `${header()}
<h1>Help with pin&#39;d</h1>
<p>Something not working, or a question that isn&#39;t answered here? Write to ${MAIL}. A person reads it.</p>

<h2>Pinning in</h2>
<p><strong>How do I pin in?</strong> Open an event, tap <em>Pin in</em>, and give your first name and who&#39;s coming with you. You don&#39;t need an account. pin&#39;d is for people 19 or older.</p>
<p><strong>Is it a ticket?</strong> No. It only says you&#39;re going. If the event needs a ticket, you still need one.</p>
<p><strong>My plans changed.</strong> Open the event and tap <em>Change or remove my pin</em>.</p>

<h2>Meeting people</h2>
<p><strong>How do I meet people?</strong> On an event you&#39;ve pinned, tap <em>I&#39;d like to meet people here</em>. The first time, we ask for your date of birth, your gender, a photo and a way to sign in.</p>
<p><strong>What happens then?</strong> You join the room for that event, where everyone who would like to meet can talk. You can start or join a squad, a small group going together, or ask someone for a 1-on-1 chat if you both have 1-on-1 switched on.</p>
<p><strong>Who can see me?</strong> Only people who have pinned in to the same event and also said they&#39;d like to meet, and people you&#39;re connected with. To stop, open the event and tap <em>Stop being open to meeting here</em>.</p>

<h2>Report and block</h2>
<p>${escape(SAFETY_COPY.app)}</p>
<p>To unblock someone, go to Profile → Safety &amp; settings → <em>Blocked people</em>. If you are in danger, call 911 first.</p>

<h2>Deleting your account</h2>
<p>Go to Profile → Safety &amp; settings → <em>Delete my account</em>. It tells you what goes and what stays, asks once more, and then deletes it straight away. It can&#39;t be undone. If you can&#39;t use the app, write to ${MAIL}.</p>`,
    {
      title: "Help · pin'd",
      description: "Pinning in, meeting people, report and block, and deleting your account.",
      footer: `<a href="/">this week&#39;s crowds</a>${DOT}<a href="/about">about</a>${DOT}<a href="/privacy">privacy</a>${DOT}<a href="/terms">terms</a>${DOT}19+`,
    },
  );
}
