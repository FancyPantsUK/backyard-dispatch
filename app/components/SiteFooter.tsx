import { Link } from "react-router";
import { SITE } from "~/lib/meta";

export function SiteFooter() {
  return (
    <footer className="site">
      <div className="wrap cols">
        <div>
          <div className="big">Get Round the <span>Back</span>.</div>
          <p className="strapline">{SITE.strap}</p>
          <p>Keep it low, keep it honest, and check the date on everything. <b>Markets Without the Manners.</b></p>
          <nav aria-label="Footer" className="footer-nav">
            <Link to="/dispatch">Latest edition</Link>
            <Link to="/dispatch/archive">Archive</Link>
            <Link to="/about">About the Dispatch</Link>
            <Link to="/about#credits">Credits</Link>
          </nav>
        </div>
        <div>
          <p><b>Small print.</b> Quotations from Backyard programmes are matched to the recordings. Where a character writes in these pages it carries their name, and their opinions are their own. Real analysts are quoted from their own published words, with the date; the Dispatch does not speak for them or for Real Vision. Market readings are from the station's data feed at the time stated. Nothing here is investment advice.</p>
          <p className="muted">The Backyard Dispatch is published by Backyard Radio. © Backyard Radio 2026.</p>
        </div>
      </div>
    </footer>
  );
}
