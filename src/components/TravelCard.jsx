import { motion } from "framer-motion";
import SpotlightCard from "../ui/SpotlightCard";
import TiltedCard from "../ui/TitledCard";

export default function TravelCard({ item, index = 0 }) {
  return (
    <motion.article className="travel-card-wrap" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }}>
      <TiltedCard
        imageSrc={item.image}
        altText={`${item.name} travel destination`}
        captionText={item.name}
        containerHeight="330px"
        containerWidth="100%"
        imageHeight="330px"
        imageWidth="100%"
        scaleOnHover={1.04}
        rotateAmplitude={7}
        showMobileWarning={false}
        showTooltip={false}
        displayOverlayContent={true}
        overlayContent={
          <SpotlightCard className="travel-card-overlay" spotlightColor="rgba(255,255,255,0.28)">
            <div className="travel-card-copy">
              <small>{item.country}</small>
              <h3>{item.name}</h3>
              <p>{item.tag}</p>
              <a href="/contact.html">Explore destination ↗</a>
            </div>
          </SpotlightCard>
        }
      />
    </motion.article>
  );
}
