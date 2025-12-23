import { NavLink } from 'react-router-dom';
import './Nav.css';

const setActive = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'active' : '';

export default function Nav() {
  return (
    <nav>
      <NavLink to="/" className={setActive}>Головна</NavLink>
      <NavLink to="/about" className={setActive}>Про Київ</NavLink>
      <NavLink to="/main-attraction" className={setActive}>Софійський собор</NavLink>
      <NavLink to="/attractions/lavra" className={setActive}>Лавра</NavLink>
      <NavLink to="/attractions/maidan" className={setActive}>Майдан</NavLink>
      <NavLink to="/attractions/khreschatyk" className={setActive}>Хрещатик</NavLink>
      <NavLink to="/gallery" className={setActive}>Галерея</NavLink>
    </nav>
  );
}
