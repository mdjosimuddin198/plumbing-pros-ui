import Image from "next/image";
import FrequentlyAskQuestion from "./components/FrequentlyAskQuestion";
import GetInTouch from "./components/GetInTouch";
import Footer from "./components/Footer";

const Home = () => {
  return (
    <>
      <section className="mx-4">
        <FrequentlyAskQuestion />
      </section>
      <section className="mx-4">
        <GetInTouch />
      </section>
      <footer className="mx-4">
        <Footer />
      </footer>
    </>
  );
};
export default Home;
