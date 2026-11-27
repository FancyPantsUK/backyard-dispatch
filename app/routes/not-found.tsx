import { Link } from "react-router";
export function meta() { return [{ title: "Not this gate | The Backyard Dispatch" }]; }
export default function NotFound() {
  return (
    <div className="wrap">
      <header className="edition-head"><p className="kicker">404</p><h1 className="headline">Not this gate.</h1><p className="standfirst">There's nothing at this address. The archive has everything that has been published.</p><p><Link className="btn" to="/dispatch/archive">Go to the archive</Link></p></header>
    </div>
  );
}
