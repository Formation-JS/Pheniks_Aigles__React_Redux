import { NavLink } from 'react-router';
import style from './header.module.css'
import type { MyLink } from '../../../shared/types/header';

const navLinks: MyLink[] = [
  { href: '/', name: 'Accueil', icon: '🏠' },
  { href: '/about', name: 'About', icon: '🧓' },
  { href: '/message', name: 'Message', icon: '📜' }
];

export default function Header() {

  return (
    <header>
      <span>React / Redux</span>
      <ul>
        {navLinks.map(link => (
          <li key={link.href}>
            <NavLink to={link.href} className={({isActive}) => isActive ? style['link-act'] : style['link-def']} >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </header>
  );
}