import type { Route } from "./+types/about";
import { Link } from "react-router";
import { pageMeta, SITE } from "~/lib/meta";

export function meta(_: Route.MetaArgs) {
  return pageMeta({ title: "About | The Backyard Dispatch", description: "The Backyard Dispatch is Backyard Radio's newspaper. " + SITE.strap, path: "/about" });
}

export default function About() {
  return (
    <div className="wrap">
      <header className="edition-head">
        <p className="kicker">About the paper</p>
        <h1 className="headline">Real stories. Unfiltered opinions. Characters with absolutely no intention of behaving.</h1>
        <p className="standfirst">The Backyard Dispatch is the newspaper of Backyard Radio: a station with programmes, presenters, music and broadcasts, and a cast who have taken over the newsroom.</p>
      </header>
      <div className="prose sec about">
        <h2>Who writes it</h2>
        <p>Deacon "Low Beam" Moss edits. Moneypenny checks the facts and keeps the record. Jerry B takes the trader's seat, Paco looks at the plumbing, Fernando and Valentina keep the Shopping List, Aunt Sally reads the news from across the fence, and the Rant Wall, Shaz, Gav, Kev, Bev and Malcolm, reads the rest of Britain's news so you don't have to.</p>
        <h2>How it works</h2>
        <p>The prices, statistics and quotations in these pages are real, dated and sourced. When the paper quotes a Backyard programme, the line has been matched to the recording. When a character writes in these pages, it is marked with their name; their opinions are their own and are not advice about anything. When a real analyst's view is reported, it is their view, from their own published words, with the date, and the Dispatch does not speak for them.</p>
        <p>Research views are scored on the horizon the analyst set, not ours. Nobody is marked right or wrong before the date arrives. Published editions are not quietly rewritten; corrections are dated and printed at the end of the section they correct.</p>
        <h2>Where to find the station</h2>
        <p>Released episodes, songs and playlists are listed in each edition's <Link to="/dispatch#coming-round-the-back">Coming round the back</Link> section. Where a programme is members-only, the listing says so.</p>
        <h2 id="credits">Credits</h2>
        <p className="credits">Earth textures: Solar System Scope, CC BY 4.0. Typefaces: Anton, Oswald, Playfair Display, Source Serif 4 and IBM Plex Mono via Google Fonts. Artwork and characters: Backyard Radio. Source code and asset provenance are published with the project on GitHub.</p>
        <p className="note">Keep it low, keep it honest, and check the date on everything. Get Round the Back. Markets Without the Manners.</p>
      </div>
    </div>
  );
}
