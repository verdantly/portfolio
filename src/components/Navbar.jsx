import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div data-animation="default" data-collapse="medium" data-duration="400" data-easing="ease" data-easing2="ease" role="banner" className="navbar w-nav">
      <div className="container w-container">
        <Link to="/" aria-current="page" className="brand w-nav-brand w--current">
          <div className="nav-logo">Daniel Tran's Portfolio</div>
        </Link>
        <nav role="navigation" className="nav-menu-2 w-nav-menu">
          <Link to="/projects" className="nav-link w-nav-link">Projects</Link>
          <Link to="/about" className="nav-link w-nav-link">About</Link>
          <a href="mailto:daniel.q.tran@gmail.com?subject=Hello!" className="nav-link w-nav-link">Contact</a>
        </nav>
        <div className="menu-button w-nav-button">
          <div className="icon w-icon-nav-menu"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
