import { Link } from 'react-router-dom';
import { NAV_SECTIONS, SYSTEM_INFO } from '../data/droneData';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <div className="footer__heading">
            <span className="footer__wordmark">{SYSTEM_INFO.wordmark}</span>
            <span className="footer__ver font-terminal">{SYSTEM_INFO.version}</span>
            <span className="footer__divider">//</span>
            <span className="footer__lab">{SYSTEM_INFO.lab}</span>
          </div>
          <p className="footer__note">
            First-year engineering IDEA Lab educational console integrating
            Drone Lab quadcopter studies with AR/VR Lab 3D visualization and
            mobile Augmented Reality support.
          </p>
        </div>

        <div className="footer__nav-col">
          <span className="footer__nav-title">SYSTEM DIRECTORY</span>
          <div className="footer__links">
            {NAV_SECTIONS.map((item) => (
              <Link key={item.path} to={item.path} className="footer__link">
                <span>{item.code}</span>
                <span>{item.shortLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>IDEA LAB // DRONE LAB + AR/VR LAB</span>
          <span>AEROVISION V1.0 · EDUCATIONAL VISUALISATION</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
