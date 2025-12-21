import "./Home.css";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
    

      <section className="food-types">
        <ul>
          <li>
            <img src="/images/iteration-2-images/icons/1.svg" className="icon" />
            YENİ! Kore
          </li>
          <li>
            <img src="/images/iteration-2-images/icons/2.svg" className="icon" />
            Pizza
          </li>
          <li>
            <img src="/images/iteration-2-images/icons/3.svg" className="icon" />
            Burger
          </li>
          <li>
            <img src="/images/iteration-2-images/icons/4.svg" className="icon" />
            Kızartmalar
          </li>
          <li>
            <img src="/images/iteration-2-images/icons/5.svg" className="icon" />
            Fast Food
          </li>
          <li>
            <img src="/images/iteration-2-images/icons/6.svg" className="icon" />
            Gazlı İçecek
          </li>
        </ul>
      </section>

      <section className="cta">
        <div className="container-card">
          <div className="card-left">
            <h2 className="card-left-title">
              Özel <br /> Lezzetus
            </h2>
            <p className="card-left-text">Position:Absolute Acı Burger</p>
            <Link to="/order">
              <button className="card-left-btn">SİPARİŞ VER</button>
            </Link>
          </div>

          <div className="card-right">
            <div className="card-upper">
              <h2 className="card-upper-title">
                Hackathlon <br /> Burger Menü
              </h2>
              <Link to="/order">
                <button className="card-upper-btn">SİPARİŞ VER</button>
              </Link>
            </div>

            <div className="card-lower">
              <h2 className="card-lower-title">
                <span className="highlight">Çoooook</span> hızlı <br /> npm gibi
                kurye
              </h2>
              <Link to="/order">
                <button className="card-lower-btn">SİPARİŞ VER</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="menu">
        <div className="container-menu">
          <p className="menu-subtitle">en çok paketlenen menüler</p>
          <h2 className="menu-title">
            Acıktıran Kodlara Doyuran Lezzetler
          </h2>
        </div>
      </section>

      <section className="menu-list">
        <div className="container">
          <div className="cards">
            <div className="card">
              <img src="/images/iteration-2-images/pictures/food-1.png" />
              <h3 className="card-title">Terminal Pizza</h3>
              <div className="card-info">
                <span>4.9</span>
                <span>(200)</span>
                <span className="price">60₺</span>
              </div>
            </div>

            <div className="card">
              <img src="/images/iteration-2-images/pictures/food-2.png" />
              <h3 className="card-title">
                Position Absolute Acı Pizza
              </h3>
              <div className="card-info">
                <span>4.9</span>
                <span>(200)</span>
                <span className="price">60₺</span>
              </div>
            </div>

            <div className="card">
              <img src="/images/iteration-2-images/pictures/food-3.png" />
              <h3 className="card-title">
                useEffect Tavuklu Burger
              </h3>
              <div className="card-info">
                <span>4.9</span>
                <span>(220)</span>
                <span className="price">60₺</span>
              </div>
            </div>
          </div>
        </div>
      </section>

     
    </>
  );
}
