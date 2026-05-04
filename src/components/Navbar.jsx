import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-honey-gold shadow-md py-3 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="font-bold text-2xl text-dark-brown tracking-tight">BSADS</span>
      </div>
      <div className="flex gap-4">
        <NavLink to="/" className={({ isActive }) => isActive ? 'text-forest-green font-semibold' : 'text-dark-brown hover:text-forest-green'}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'text-forest-green font-semibold' : 'text-dark-brown hover:text-forest-green'}>About</NavLink>
        <NavLink to="/blog" className={({ isActive }) => isActive ? 'text-forest-green font-semibold' : 'text-dark-brown hover:text-forest-green'}>Blog</NavLink>
        <NavLink to="/team" className={({ isActive }) => isActive ? 'text-forest-green font-semibold' : 'text-dark-brown hover:text-forest-green'}>Team</NavLink>
        <NavLink to="/gallery" className={({ isActive }) => isActive ? 'text-forest-green font-semibold' : 'text-dark-brown hover:text-forest-green'}>Gallery</NavLink>
        <NavLink to="/admin" className={({ isActive }) => isActive ? 'text-forest-green font-semibold' : 'text-dark-brown hover:text-forest-green'}>Admin</NavLink>
      </div>
    </nav>
  );
}
