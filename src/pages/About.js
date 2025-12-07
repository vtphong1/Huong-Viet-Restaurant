import "./About.css";
import AboutPic1 from "../images/logos/aboutus1.jpg";
import AboutPic2 from "../images/logos/aboutus2.jpg";

const About = () => {
  return (
    <>
      <section className="container my-3">
        <div className="row justify-center">
          <div className="col-md-6 col-sm-12 align-self-start pd">
            <h2 className="lemon-primary-lemon">Hương Việt</h2>
            <h3 className="emon-primary-dark">Ẩm Thực Tinh Hoa tại Hà Nội</h3>
            <p>
              Tọa lạc ngay giữa lòng Hà Nội, Hương Việt là nơi hội tụ những hương vị tinh tế của ẩm thực truyền thống Việt Nam 
              được chế biến với phong cách hiện đại. Từ những món ăn giản dị nhưng đậm đà như phở, bún chả, 
              đến các món fusion sáng tạo, mỗi trải nghiệm ẩm thực tại đây đều là một hành trình khám phá vị giác độc đáo.
            </p>
            <p>
              Không gian nhà hàng ấm cúng, được thiết kế kết hợp giữa nét cổ điển Hà Nội và phong cách hiện đại, mang đến cảm giác thư giãn và gần gũi.
              Đội ngũ nhân viên tận tâm luôn sẵn sàng phục vụ, giúp mỗi bữa ăn trở thành khoảnh khắc đáng nhớ.
            </p>
            <p>Hãy đến Hương Việt để thưởng thức những món ăn tinh hoa, tận hưởng không gian ấm áp và cảm nhận trọn vẹn tinh thần ẩm thực Hà Nội.</p>
          </div>
          <div className="col-md-6 col-sm-12 text-center align-self-center">
            <div className="my-3">
              <img className="about-pic img-fluid" src={AboutPic1} alt="About us 1" />
            </div>
            <div>
              <img className="about-pic img-fluid" src={AboutPic2} alt="About us 2" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
