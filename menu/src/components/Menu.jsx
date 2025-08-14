import React from "react";
import { useLocation, Link } from "react-router-dom";

function Menu() {
    const location = useLocation();

    const active = (path) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`)
      ? "menu__item-active"
      : "";

  return (
    <nav className="menu">
      <Link className={`menu__item ${active("/")}`} to="/">
        Главная
      </Link>
      <Link className={`menu__item ${active("/drift")}`} to="/drift">
        Дрифт-такси
      </Link>
      <Link className={`menu__item ${active("/timeattack")}`} to="/timeattack">
        Time Attack
      </Link>
      <Link className={`menu__item ${active("/forza")}`} to="/forza">
        Forza Karting
      </Link>
    </nav>
  );
}

export default Menu;