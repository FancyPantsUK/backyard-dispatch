import { Link } from "react-router";

export function SiteFooter() {
  return (
    <footer className="site">
      <div className="wrap cols">
        <div>
          <div className="big">Get Round the <span>Back</span>.</div>
          <p>Keep it low, keep it honest, and check the date on everything. Markets Without the Manners.</p>
          <p>
            <Link to="/dispatch/archive">Archive</Link> · <Link to="/about">About the Dispatch</Link>
          </p>
        </div>
        <div>
          <p><b>Small print.</b> Verified quotations from Backyard programmes are marked as such and matched to the recordings. Character panels are new writing in the characters' established voices and are fiction. Real people are quoted only from their own published words, with the source and date; nobody here speaks for them or for Real Vision. Market readings are from the station's data feed at the time stated. This is a newspaper from a radio station that does not exist about a world that does. Not investment advice.</p>
          <p>Earth textures: Solar System Scope (CC BY 4.0), via Three.js Journey. Globe shaders: the owner's MIT Earth Compression project, reused.</p>
        </div>
      </div>
    </footer>
  );
}
