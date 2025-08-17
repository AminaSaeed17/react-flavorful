import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import styleNav from './Navbar.module.css'

export default function Navbar() {
    return (
      <>
        <nav className={`${styleNav.nav} navbar navbar-expand-lg`}>
          <div className="container-fluid">
            <NavLink className={`${styleNav.logo} navbar-brand`} to={"/"}>
              Flavorful
            </NavLink>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className={`${styleNav.ul} navbar-nav me-auto mb-2 mb-lg-0`}>
                <li className="nav-item">
                  <NavLink
                    className={`nav-link fw-bold ${styleNav.link}`}
                    aria-current="page"
                    to={"/"}
                  >
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={`nav-link fw-bold ${styleNav.link}`}
                    to={"category"}
                  >
                    Category
                  </NavLink>
                </li>
                <li className="nav-item ">
                  <NavLink
                    className={`nav-link fw-bold ${styleNav.link}`}
                    to={"about"}
                  >
                    About
                  </NavLink>
                </li>
                <li className="nav-item ">
                  <NavLink
                    className={`nav-link fw-bold ${styleNav.link}`}
                    to={"contact"}
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>
              <form action="#">
                <button className={`${styleNav.reservBtn} btn btn-danger`}>
                  Reservation
                </button>
              </form>
            </div>
          </div>
        </nav>
      </>
    );
}
