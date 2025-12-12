import { Nav } from "../Nav/Nav"
import { Link } from "react-router-dom"
import "./Header.css"

export const Header = () => {
  return (
    <header>
      <div className="header-container">
        <Link to={"/"} className="brand-link">
          <img src="/Logo.png" alt="Laura Ferretería" />
          <span className="brand-name">Laura Ferretería</span>
        </Link>
        <Nav />
      </div>
    </header>
  )
}
