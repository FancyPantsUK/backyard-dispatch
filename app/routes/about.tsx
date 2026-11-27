import type { Route } from "./+types/about";
import { pageMeta } from "~/lib/meta";

export function meta(_: Route.MetaArgs) {
  return pageMeta({ title: "About · The Backyard Dispatch", description: "What The Backyard Dispatch is, who writes it, and the rules it keeps.", path: "/about" });
}

export default function About() {
  return (
    <div className="wrap">
      <header className="edition-head">
        <p className="kicker">About the paper</p>
        <h1 className="headline">A newspaper from a radio station that does not exist, about a world that does.</h1>
      </header>
      <div className="prose sec">
        <p>The Backyard Dispatch is Backyard Radio's publication. It is edited by Deacon "Low Beam" Moss and fact-checked by Moneypenny. The characters are ours. The prices, the statistics and the researchers' words are real, dated and sourced.</p>
        <h2>The rules</h2>
        <p><b>Verified quotations</b> from Backyard programmes are marked as such and matched to the recordings. <b>Character panels</b> are new writing in the characters' established voices and are fiction, always labelled. <b>Real people</b> are quoted only from their own published words, with the source and date; nobody here speaks for them or for Real Vision. <b>Market readings</b> are from the station's data feed at the time stated. Nothing is investment advice.</p>
        <h2>The globe</h2>
        <p>The interactive globe on the front page is the owner's original Three.js Earth, first built for the MIT Earth Compression project and carried over here with its shaders intact. Earth textures are from Solar System Scope (CC BY 4.0), via Three.js Journey.</p>
        <p className="note">Keep it low, keep it honest, and check the date on everything.</p>
      </div>
    </div>
  );
}
