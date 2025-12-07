import data from "../data";
import Card from "../components/Card";

const Menu = () => {
  return (
    <>
      <section className="container my-3">
        <h1>Thực đơn của chúng tôi</h1>
        <div className="my-5">
          <h2>Món khai vị</h2>
          <div className="special-body">
            {data.map((element, index) => {
              return element.type === "appetizer" ? <Card key={index} data={element} /> : "";
            })}
          </div>
        </div>

        <div className="my-5">
          <h2>Món chính</h2>
          <div className="special-body">
            {data.map((element, index) => {
              return element.type === "main" ? <Card key={index} data={element} /> : "";
            })}
          </div>
        </div>

        <div className="my-5">
          <h2>Món tráng miệng</h2>
          <div className="special-body">
            {data.map((element, index) => {
              return element.type === "dessert" ? <Card key={index} data={element} /> : "";
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Menu;
