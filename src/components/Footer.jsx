import { motion } from "framer-motion";

function Footer(){
    return (
        <motion.footer className="footer" 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            viewport={{once:true}}
            >

                <a className="logo" href="/">
                    <span>✈</span>
                    <b>Traverse
                        <small>Travel Agency</small>
                    </b>
                </a>

                <p>thoughtfull journey. Unforgettable memories</p>
                <div className="footer-links">
                    <a href="/destination.html">Destination</a>
                    <a href="/packages.html">Packages</a>
                    <a href="/contact.html">Conatact</a>
                </div>
                <small> {new Date().getFullYear()}Travel agency website</small>
            </motion.footer>
    );
}

export default Footer;