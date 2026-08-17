import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">BookNest Dashboard</Link>
      <div className="navbar-nav flex-row flex-wrap gap-2">
        <Link className="nav-link text-white" to="/">Home</Link>
        <Link className="nav-link text-white" to="/conditional">Conditional</Link>
        <Link className="nav-link text-white" to="/list">List</Link>
        <Link className="nav-link text-white" to="/nested">Nested</Link>
        <Link className="nav-link text-white" to="/children">Children</Link>
        <Link className="nav-link text-white" to="/counter">Counter</Link>
        <Link className="nav-link text-white" to="/usestate">useState</Link>
        <Link className="nav-link text-white" to="/useref">useRef</Link>
        <Link className="nav-link text-white" to="/clock">Clock</Link>
        <Link className="nav-link text-white" to="/manual-form">Manual Form</Link>
        <Link className="nav-link text-white" to="/library-form">Library Form</Link>
        <Link className="nav-link text-white" to="/employees">Employees</Link>
        <Link className="nav-link text-white" to="/students">Students</Link>
      </div>
    </nav>
  );
}

export default Navbar;