import React, { useState } from "react";
import { motion } from "framer-motion";

import Header from "./header";
import AboutUs from "./AboutUs";
import Footer from "./footer";
import Logo2 from "./assests/full-logo-peruma.png";
import BookGallery from "./Books";
import WorkshopGallery from "./Workshops.jsx";
import CollaborationForm from "./collaborate";
import Gallery from "./Gallery";
import ImageCarousel from "./imagescrol";
import NotificationCard from "./NotificationCard";

const StatisticsSection = () => {
  const stats = [
    { number: "13+", label: "Innovative activity Books" },
    { number: "100+", label: "Happy Students" },
    { number: "25+", label: "Schools" },
    { number: "2+", label: "Years Experience" },
  ];

  return (
    <div className="relative z-10 bg-gradient-to-br from-blue-900/90 to-blue-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, translateY: 20 }}
              whileInView={{ opacity: 1, translateY: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.5,
              }}
              viewport={{ once: true }}
              className="p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <div className="text-3xl font-bold mb-2 text-cyan-300">
                {stat.number}
              </div>
              <div className="text-sm uppercase tracking-wider text-blue-100">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const NotificationSection = () => {
  const notifications = [
    {
      id: 1,
      title: "AI Workshop 2025",
      preview: "Join us for a hands-on workshop on AI and ML...",
      description:
        "Explore AI fundamentals, practical tools, and applications. Open to all students!",
      date: "July 10, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Auditorium Block B",
      poster: " ",
    },
    // {
    //   id: 2,
    //   title: "Startup Pitch Day",
    //   preview: "Pitch your innovative ideas to top investors...",
    //   description:
    //     "An amazing opportunity for students to showcase startups and get funding.",
    //   date: "July 20, 2025",
    //   time: "2:00 PM - 5:00 PM",
    //   location: "Innovation Hall, Block D",
    //   poster: "https://via.placeholder.com/600x300?text=Startup+Pitch+Day",
    // },
    // Uncomment to test single notification
    // Remove or comment above to test single layout
  ];

  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -340 : 340,
        behavior: "smooth",
      });
    }
  };

  const isMultiple = notifications.length > 1;

  return (
    <section id="notifications" className="bg-white py-12 relative z-10">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-2xl font-bold text-center mb-10 text-blue-900"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          ANNOUNCEMENTS
        </motion.h2>

        <div className="relative">
          {/* Arrows only if more than one notification */}
          {isMultiple && (
            <>
              <div className="absolute -left-6 top-1/2 transform -translate-y-1/2 z-10">
                <button
                  onClick={() => scroll("left")}
                  className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
                  aria-label="Scroll left"
                >
                  ←
                </button>
              </div>

              <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 z-10">
                <button
                  onClick={() => scroll("right")}
                  className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
                  aria-label="Scroll right"
                >
                  →
                </button>
              </div>
            </>
          )}

          <div
            ref={scrollRef}
            className={`${
              isMultiple
                ? "flex overflow-x-auto space-x-6 scrollbar-hide px-2"
                : "flex justify-center"
            }`}
          >
            {notifications.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className={`${
                  isMultiple ? "min-w-[300px] max-w-[300px]" : "w-full max-w-md"
                } flex-shrink-0`}
              >
                <NotificationCard notification={note} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const App = () => {
  return (
    <div className="min-h-screen flex flex-col font-serif">
      <Header />

      {/* Main background gradient and logo */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50" />
        <div
          className="absolute inset-0 opacity-[0.04] bg-center bg-no-repeat bg-contain block lg:block"
          style={{
            backgroundImage: `url(${Logo2})`,
          }}
        />
      </div>

      <main className="flex-1 lg:mt-18 sm:mt-16">
        <section className="relative pt-28 md:pt-16">
          <ImageCarousel />
          <StatisticsSection />
        </section>

        <NotificationSection />

        <section id="about-us" className="px-4">
          <AboutUs />
        </section>
        <section id="books" className="px-4">
          <BookGallery />
        </section>
        <section id="workshops" className="px-4">
          <WorkshopGallery />
        </section>
        <section id="gallery" className="px-4">
          <Gallery />
        </section>
        <section id="collaborate" className="px-4">
          <CollaborationForm />
        </section>
      </main>

      <section id="contact">
        <Footer />
      </section>
    </div>
  );
};

export default App;
