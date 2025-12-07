import Hero from "../components/Hero";
import Special from "../components/Special";
import brus from "../images/specials/bruschetta.jpg";
import greek from "../images/specials/greekSalad.jpg";
import dessert from "../images/specials/dessert.jpg";
import Testimonials from "../components/Testimonials";

const data = [
  {
    name: "Salad",
    price: "29,999đ",
    image: greek,
    description: "Rau xà lách, ớt chuông, ô liu và phô mai feta, trang trí với tỏi và bánh mì chiên giòn.",
  },
  {
    name: "Bánh mỳ nướng",
    price: "49,999đ",
    image: brus,
    description: "Bánh mỳ nướng phết tỏi, nêm muối và dầu ô liu.",
  },
  {
    name: "Bánh kem",
    price: "39,999đ",
    image: dessert,
    description: "Bánh mỳ kem trứng vị đặc biệt.",
  },
];

const Home = () => {
  return (
    <>
      <Hero />
      <Special data={data} />
      <Testimonials />
    </>
  );
};

export default Home;
