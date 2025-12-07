import FooterImg from "../images/logos/hv.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="pd lemon-primary-dark white row">
        <div className="row">
          <div className="col-full col-half col-3rd mb-5 foot-center">
            <img className="footer-logo" src={FooterImg} alt="Little lemon footer pic" />
          </div>
          <div className="col-full col-half col-3rd mb-5 foot-center">
            <h4>Sơ đồ Web</h4>
            <Link className="block" to="/">
              Trang chủ
            </Link>
            <Link className="block" to="/about">
              Giới thiệu
            </Link>
            <Link className="block" to="/menu">
              Thực đơn
            </Link>
            <Link className="block" to="/reserve">
              Đặt bàn
            </Link>
          </div>
          <div className="col-full col-half col-3rd mb-5 foot-center">
            <h4>Liên hệ</h4>
            <address>
              Phú Diễn, Bắ Từ Liêm
              <br />
              Hà Nội, Việt Nam
            </address>
            <a className="footer-block" href="tel:+11234567890">
              123&nbsp;456&#45;7890
            </a>
            <br />
            <a className="footer-block" href="mailto: CSR@littlelemon.com">
              ElViento
            </a>
          </div>
        </div>
        <div className="col-full foot-center">
          <p>&copy; 2025 Coursera Meta Front-End Developer by El Viento.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
