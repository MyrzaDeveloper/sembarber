import { Barber } from "./barbers";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Reviews } from "./Reviews";
import { Service } from "./Service";
import { Work } from "./Work";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Service />
      <Barber />
      <Reviews />
      <Work />
      <Contact/>
    </div>
  );
};

export default HomePage;
