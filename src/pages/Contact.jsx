import {motion} from "framer-motion";
import Aurora from "../ui/Aurora";
import BlurText from "../ui/BlurText";
import Magnet from "../ui/Magnet";
import { useState } from "react";

function Contact(){
  const [sent, setSent] = useState(false);
  function submit(e){e.preventDefault();setSent(true);}
  return <>
    <section className="page-hero compact"><div className="page-aurora"><Aurora colorStops={["#9acbed","#e6f3fb","#9abde8"]} speed={.2} lightMode opacity={.65}/></div><small>LET'S START PLANNING</small><BlurText text="Where will we take you next?" animateBy="words" direction="top" delay={80} className="page-title"/><p>Tell us what you have in mind. We would love to hear about the journey you are dreaming of.</p></section>
    <section className="contact-section section"><div><small className="section-kicker">GET IN TOUCH</small><h2>Every great trip<br/>starts with <em>hello.</em></h2><p>Share a few details. This demo form shows a local confirmation and does not send email.</p><p>✉ &nbsp; hello@traverse.example</p><p>⌖ &nbsp; Coimbatore, Tamil Nadu, India</p></div>
      <motion.form onSubmit={submit} initial={{opacity:0,x:18}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><label>Your name<input required name="name" placeholder="Enter your name"/></label><label>Email address<input required name="email" type="email" placeholder="you@example.com"/></label><label>Where would you like to go?<input name="destination" placeholder="A place on your wish list"/></label><label>Tell us about your trip<textarea required rows="5" name="message" placeholder="Travel dates, interests or anything else..."/></label><Magnet padding={45} magnetStrength={4}><button className="button" type="submit">Send enquiry ↗</button></Magnet>{sent&&<p className="success" role="status">Thank you! Demo form submitted locally. No message was sent.</p>}</motion.form>
    </section>
  </>;
}

export default Contact;