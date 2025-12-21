import "./Header.css";
import { Link } from "react-router-dom";

export default function Header({ variant = "minimal" }) {
  return (
    <header className={`header ${variant}`}>
      <Link to="/" className="header-logo">
        Teknolojik Yemekler
      </Link>

      {variant === "full" && (
        <div className="hero-content">
          <p className="hero-second-text">fırsatı kaçırma</p>

          <h1 className="hero-title">
            KOD ACIKTIRIR <br /> PIZZA, DOYURUR
          </h1>

          <Link to="/order">
            <button className="hero-btn">ACIKTIM</button>
          </Link>
        </div>
      )}
    </header>
  );
}
