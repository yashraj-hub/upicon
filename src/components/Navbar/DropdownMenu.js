import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./DropdownMenu.css";

const DropdownMenu = ({ title, menuItems }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <li className="dropdown">
      <span className="dropdown-toggle">{title.label}▾</span>
      <ul className="dropdown-menu">
        {menuItems.map((item) => (
          <li key={item.label} className={item.submenu ? "has-submenu" : ""}>
            <Link to={item.path} className={isActive(item.path) ? "active-link" : ""}>
              {item.label}
              {item.submenu && (
                <i className="fa-solid fa-chevron-right submenu-icon"></i>
              )}
            </Link>
            {item.submenu && (
              <ul className="dropdown-submenu">
                {item.submenu.map((sub) => (
                  <li key={sub.label}>
                    <Link to={sub.path} className={isActive(sub.path) ? "active-link" : ""}>    
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </li>
  );
};

export default DropdownMenu;