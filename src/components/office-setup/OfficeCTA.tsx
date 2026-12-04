import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const OfficeCTA = () => {
  return (
    <section id="office-cta" className="py-16 md:py-24 bg-ds-navy relative overflow-hidden">

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Build & Scale Your Office Operations with DirectShelf
          </h2>

          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10">
            Whether you are setting up your first office, expanding across cities, or building
            enterprise workspace infrastructure, DirectShelf delivers execution with
            speed, operational expertise, and business-focused solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <motion.a
              href="mailto:sales@directshelf.in"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-6 py-4 bg-ds-orange hover:bg-[#F07A3A]
                       rounded-lg text-ds-deep font-bold
                       transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <Mail className="w-5 h-5" />
              sales@directshelf.in
            </motion.a>
          </div>

          <motion.a
            href="tel:+91 99027 53404"
            whileHover={{ scale: 1.02 }}
            className="inline-flex items-center gap-2 mt-6 text-white/80 hover:text-white
                     transition-colors duration-300"
          >
            <Phone className="w-5 h-5" />
            <span className="text-lg font-medium">+91 99027 53404</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default OfficeCTA;
