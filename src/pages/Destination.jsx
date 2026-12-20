import Aurora from "../ui/Aurora";
import BlurText from "../ui/BlurText";
import TravelCard from "../components/TravelCard";
import Reveal from "../components/Reveal";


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
  {
    name: "Swiss Alps",
    country: "SWITZERLAND",
    tag: "Fresh air and mountain views",
    kind: "swiss",
    image: "/images/swiss.png"
  },
  {
    name: "Santorini",
    country: "GREECE",
    tag: "Blue horizons and whitewashed lanes",
    kind: "santorini",
    image: "/images/santorini.png"
  }
];


function Destination(){
  return <>
    <section className="page-hero compact">

      <div className="page-aurora">
        <Aurora colorStops={["#a3d9f4","#e7f3fc","#a9c9ee"]} speed={.2} lightMode opacity={.65}/>
      </div>

      <small>FIND YOUR NEXT SOMEWHERE</small>
      <BlurText text="Places to fall for." animateBy="words" direction="top" delay={80} className="page-title"/>
      <p>From iconic city streets to slow island mornings, choose the setting for your next story.</p>

    </section>

    <section className="section">

      <Reveal><h2>Explore our <em>favourites.</em></h2></Reveal>
      <div className="destination-grid three-col">{places.map((item,i)=><TravelCard item={item} index={i} key={item.name}/>)}</div>
    
    </section>
</>;}

export default Destination;