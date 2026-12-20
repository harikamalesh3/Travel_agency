import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const links = [
    ["Home", "/"],["About", "/about.html"],["Destination", "/destination.html"],["Packages", "/packages.html"],["Contact", "/contact.html"]
]

function Navbar(){
    const [dark, setDark] = useState(()=>localStorage.getItem("traverse-theme")==="dark");
    useEffect(()=>{
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        localStorage.setItem("traverse-theme", dark ? "dark":"light");
    }, [dark]);

    const path = location.pathname;
    return(
        <motion.header className="nav"
            initial={{y:-22, opacity:0}}
            animate={{y:0, opacity: 1}}>
            <a className="logo" href="/"><span>✈</span><b>TRAVERSE<small>TRAVEL AGENCY</small></b></a>
            <nav>{links.map(([label, href])=>
                <a key={href} className={(href === "/" ? path === "/" || path.endsWith("index.html"): path===href) ? "active": ""} 
                href={href}>{label}</a>)}
            </nav>

            <div className="nav-actions">
                <button className="theme-toggle" onClick={() => setDark(v => !v)} aria-label="Toggle colour theme">{dark ? "☾" : "☀"}</button>
                <a className="button button-small" href="/contact.html">plan a trip</a>
            </div>
        </motion.header>
    );
};

export default Navbar;