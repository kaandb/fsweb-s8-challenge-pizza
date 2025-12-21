import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          <h2 className="footer-logo">
            Teknolojik <br /> Yemekler
          </h2>

          <div className="footer-info">
            <div className="info-item">
              <img src="/images/iteration-2-images/footer/icons/icon-1.png" />
              <p>
                341 Londonderry Road,
                <br />
                Istanbul Türkiye
              </p>
            </div>

            <div className="info-item">
              <img src="/images/iteration-2-images/footer/icons/icon-2.png" />
              <p>aciktim@teknolojikyemekler.com</p>
            </div>

            <div className="info-item">
              <img src="/images/iteration-2-images/footer/icons/icon-3.png" />
              <p>+90 216 123 45 67</p>
            </div>
          </div>
        </div>

        <div className="footer-middle">
          <h3>Hot Menu</h3>
          <ul>
            <li>Terminal Pizza</li>
            <li>5 Kişilik Hackathlon Pizza</li>
            <li>useEffect Tavuklu Pizza</li>
            <li>Beyaz Console Frosty</li>
            <li>Testler Geçti Mutlu Burger</li>
            <li>Position Absolute Acı Burger</li>
          </ul>
        </div>

        <div className="footer-right">
          <h3>Instagram</h3>
          <ul className="insta">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <li key={i}>
                <img
                  src={`/images/iteration-2-images/footer/insta/li-${i}.png`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2023 Teknolojik Yemekler.</p>
      </div>
    </footer>
  );
}
