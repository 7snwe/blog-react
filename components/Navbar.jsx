import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Tech Blog</h2>

      <div className="links">
        <NavLink to="/" end>
          الرئيسية
        </NavLink>

        <NavLink to="/add-post">
          إضافة مقال
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
