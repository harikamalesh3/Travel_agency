import { motion } from "framer-motion";
import Aurora from "../ui/Aurora";
import Magnet from "../ui/Magnet";
import BlurText from "../ui/BlurText";
import Reveal from "../components/Reveal";
import TravelCard from "../components/TravelCard";

const places = [
  {
    name: "Paris",
    country: "FRANCE",
    tag: "Art, cafés and romance",
    kind: "paris",
    image: "/images/paris.png"
  },
  {
    name: "Dubai",
    country: "UNITED ARAB EMIRATES",
    tag: "Modern wonders and desert skies",
    kind: "dubai",
    image: "/images/dubai.png"
  },
  {
    name: "Bali",
    country: "INDONESIA",
    tag: "Temples, beaches and calm",
    kind: "bali",
    image: "/images/bali.png"
  },
  {
    name: "New York",
    country: "UNITED STATES",
    tag: "A city that never stands still",
    kind: "newyork",
    image: "/images/newyork.png"
  },  
];

function Home() {
  return <>
    <section className="hero">

      <div className="hero-aurora">
        <Aurora colorStops={["#8fc8ef", "#d8eefa", "#9abde8"]} amplitude={1.1} blend={.55} speed={.35} height={.62} opacity={.8} lightMode mouseInteraction />
      </div>

      <div className="hero-copy">
        <span className="eyebrow">✦ EXPLORE · DISCOVER · TRAVEL</span>
        <BlurText className="hero-title"
          text="TRAVEL AGENCY" 
          animateBy="letters" 
          direction="top" 
          delay={80}/>

        <motion.h2 
          initial={{ opacity: 0, y: 14 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: .45 }}>
            Your dream journey, our priority.
        </motion.h2>

        <p>Discover the world with thoughtful travel planning,<br className="desktop-break"/> handpicked escapes and experiences to remember.</p>
        <div className="hero-buttons">
          <Magnet padding={70} magnetStrength={3} wrapperClassName="magnet-wrap"><a className="button" href="/destination.html">Explore destination →</a></Magnet>
          <Magnet padding={60} magnetStrength={4} wrapperClassName="magnet-wrap"><a className="outline-button" href="/about.html">Discover our story</a></Magnet>
        </div>
      </div>

      <motion.div className="plane-visual" 
        initial={{ opacity: 0, x: 90, rotate: 10 }} 
        animate={{ opacity: 1, x: 0, rotate: 0 }} 
        transition={{ duration: 1 }}>

        <img src="/images/plane.webp" alt="Blue and white passenger airplane"/>
      </motion.div>

      <small className="hero-foot">01 / 05 <span>MADE FOR THE JOURNEY</span></small>
    </section>

    <section className="quick-search">
      <div><b>⌖</b><label>DESTINATION<small>Where would you like to go?</small></label></div>
      <div><b>▣</b><label>TRAVEL STYLE<small>Find your kind of escape</small></label></div>
      <div><b>♧</b><label>TRAVELLERS<small>Make memories together</small></label></div>
      <Magnet 
        padding={45} 
        magnetStrength={4}>
          <a className="button" href="/contact.html">Plan a trip →</a>
      </Magnet>

    </section>

    <section className="section">
      <Reveal className="section-heading">
        <div>
          <small>THE WORLD IS WAITING</small>
          <h2>Popular <em>destinations</em></h2>
          <p>Find a place that feels like your next favourite story.</p>
        </div>
        <a href="/destination.html">View all destination ↗</a>
      </Reveal>
      
      <div className="destination-grid">{places.map((item, i) => <TravelCard item={item} index={i} key={item.name}/>)}</div>
    </section>
    <section className="journey-banner"><small>GO SOMEWHERE NEW</small><h2>Collect moments,<br/><em>not just miles.</em></h2><Magnet padding={55} magnetStrength={3}><a className="light-button" href="/packages.html">Find your escape ↗</a></Magnet></section>
  </>;
}

export default Home;