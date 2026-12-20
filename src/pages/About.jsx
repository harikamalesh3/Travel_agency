import {motion} from "framer-motion";
import Aurora from "../ui/Aurora";
import BlurText from "../ui/BlurText";
import Reveal from "../components/Reveal";

function About(){
  return <>
    <section className="page-hero"><div className="page-aurora"><Aurora colorStops={["#9acbed","#e6f3fb","#9abde8"]} speed={.25} lightMode opacity={.7}/></div><small> A LITTLE ABOUT US</small><BlurText text="We believe the world brings us closer." animateBy="words" direction="top" delay={90} className="page-title"/><p>Travel is more than a destination. It is the people you meet, the stories you bring home and the perspective you gain along the way.</p></section>
    <section className="split-section section"><Reveal><div className="about-art"><span>✧</span><b>✈</b><small>TRAVEL<br/>WELL</small></div></Reveal><Reveal delay={.12}><small className="section-kicker">OUR STORY</small><h2>Made for curious<br/><em>souls and open roads.</em></h2><p>Traverse began with a simple idea: planning a memorable trip should feel as exciting as taking one. We bring inspiration, practical planning and a personal touch together to help make every journey meaningful.</p><p>Whether you dream of a quiet island, a bustling city or a mountain escape, we help you take the next step with confidence.</p><a className="button" href="/destinations.html">Explore the world ↗</a></Reveal></section>
    <section className="section"><h2>Travel with <em>purpose.</em></h2><div className="values-grid">{[["01","Thoughtful planning","Journeys that feel considered, clear and personal."],["02","Curious discovery","Make room for new places, people and perspectives."],["03","People first","Your interests shape the journey."]].map(([n,t,d])=><motion.article className="value-card" key={n} whileHover={{y:-6}}><b>{n}</b><h3>{t}</h3><p>{d}</p></motion.article>)}</div></section>
  </>
}

export default About;