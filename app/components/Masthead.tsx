import { NavLink, Link } from "react-router";
import { getLatestEdition } from "~/lib/content";
import { SITE } from "~/lib/meta";

export function Masthead() {
  const latest = getLatestEdition();
  return (
    <header>
      <div className="masthead">
        <div className="wrap">
          <div className="ears">{latest.dateLabel} · No. {latest.number}</div>
          <Link className="title" to="/" aria-label="The Backyard Dispatch, home">
            <h1>The Backyard <span>Dispatch</span></h1>
            <span className="underline" aria-hidden="true" />
            <div className="strap">Markets Without the Manners.</div>
          </Link>
          <div className="ears right">Backyard Radio · Get Round the Back</div>
        </div>
      </div>
      <div className="red-bar" />
      <nav className="nav" aria-label="Sections">
        <div className="wrap">
          <NavLink to="/" end>The Globe</NavLink>
          <NavLink to="/dispatch" end>Latest edition</NavLink>
          <NavLink to="/dispatch/archive">Archive &amp; search</NavLink>
          <NavLink to={`/stories/${latest.number}-thesis-tracker`}>Thesis tracker</NavLink>
          <NavLink to={`/stories/${latest.number}-scoreboard`}>Scoreboard</NavLink>
          <NavLink to="/about">About</NavLink>
          <a className="listen-live" href={SITE.livePlayer} target="_blank" rel="noopener">Listen live <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  );
}
