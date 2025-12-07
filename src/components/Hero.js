import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section id="hero" className="container mb-3">
      <div className="info white pd pdr-65p">
        <h1 className="lemon-primary-lemon">Hương Việt</h1>
        <h2>Hà Nội</h2>
        <p>Nhà hàng chúng tôi tập trung vào các công thức truyền thống được phục vụ theo phong cách hiện đại.</p>
        <Link className="txt-dec-none" to="reserve">
          <button className="reserve-btn">Đặt bàn</button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
