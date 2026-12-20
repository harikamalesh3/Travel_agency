import { motion } from "framer-motion";
import Aurora from "../ui/Aurora";
import BlurText from "../ui/BlurText";
import Magnet from "../ui/Magnet";

const packages = [
  ["01","The Weekend Reset","3 days · 2 nights","A refreshing short escape designed to help you slow down and recharge.",["Stay inspiration","Flexible itinerary","Local highlights"]],
  ["02","The Island Chapter","6 days · 5 nights","Sunlit shores, relaxed days and room to discover island life.",["Island stay ideas","Experience guide","Travel planning support"]],
  ["03","The Grand Explorer","8 days · 7 nights","A longer adventure with culture, discovery and memorable stops.",["Multi-stop itinerary","Sightseeing ideas","Planning assistance"]]
];

function Packages(){
  return <>
    <section className="page-hero compact">

      <div className="page-aurora">
        <Aurora colorStops={["#9acbed","#e6f3fb","#9abde8"]} speed={.2} lightMode opacity={.65}/></div>
        <small>YOUR NEXT CHAPTER STARTS HERE</small>

        <BlurText text="Journeys with you in mind." animateBy="words" direction="top" delay={80} className="page-title"/>
        <p>Explore sample trip styles and get in touch to discuss a journey shaped around you.</p>
    
    </section>
    
    <section className="section package-grid">
      {packages.map((p,i)=>
      <motion.article className={`package-card ${i===1?"featured":""}`} key={p[0]} 
        initial={{opacity:0,y:24}} 
        whileInView={{opacity:1,y:0}} 
        viewport={{once:true}} 
        transition={{delay:i*.1}} 
        whileHover={{y:-7}}>
          <small>{["SHORT ESCAPE","ISLAND TIME","GO FURTHER"][i]} 
            <b>{p[0]}</b>
          </small>
          
          <h2>{p[1]}</h2>
          <strong>{p[2]}</strong>
          
          <p>{p[3]}</p>
          <ul>{p[4].map(x=><li key={x}>✦ {x}</li>)}</ul>
          <Magnet padding={50} magnetStrength={4}><a className={i===1?"light-button":"outline-button"} href="/contact.html">Ask about this trip ↗</a></Magnet>
          
      </motion.article>)}

      <p className="disclaimer">Package descriptions are illustrative examples, not live offers or confirmed prices. Contact the agency for availability and a quote.</p>
      
    </section>
  </>
}

export default Packages;