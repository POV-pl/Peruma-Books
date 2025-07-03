import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Phone, Users, Star, BookOpen, Brain, Zap, Target, Heart, Lightbulb, Award, Activity, BarChart3, X } from 'lucide-react';

const NotificationCard = ({ notification, onClick }) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -5 }}
    className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-blue-100 hover:border-orange-200"
    onClick={onClick}
  >
    <div className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-blue-900 mb-2">{notification.title}</h3>
          <p className="text-orange-600 font-semibold mb-2">{notification.subtitle}</p>
          <p className="text-gray-600 text-sm mb-4">{notification.preview}</p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          New
        </div>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-700">
          <Calendar className="w-4 h-4 mr-2 text-blue-600" />
          <span>{notification.date}</span>
        </div>
        <div className="flex items-center text-sm text-gray-700">
          <Clock className="w-4 h-4 mr-2 text-orange-600" />
          <span>{notification.time}</span>
        </div>
        <div className="flex items-center text-sm text-gray-700">
          <MapPin className="w-4 h-4 mr-2 text-blue-600" />
          <span>{notification.location}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 bg-gradient-to-r from-blue-400 to-orange-400 rounded-full border-2 border-white flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-600">250+ Activities</span>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-orange-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-orange-700 transition-all duration-200 font-semibold">
          View More
        </button>
      </div>
    </div>
  </motion.div>
);

const DetailedModal = ({ notification, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>
        
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-orange-600 text-white p-8 rounded-t-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">{notification.title}</h2>
              <p className="text-blue-100 text-lg">{notification.subtitle}</p>
            </div>
            <div className="text-right">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <div className="text-2xl font-bold">12</div>
                <div className="text-sm">JULY</div>
                <div className="text-sm">2025</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Saturday, July 12, 2025</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>10:00 AM - 5:00 PM</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>+91 86183 31380</span>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-8">
          {/* Location */}
          <div className="bg-gradient-to-r from-orange-100 to-blue-100 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
              <MapPin className="w-6 h-6 mr-2 text-orange-600" />
              Venue Location
            </h3>
            <p className="text-gray-700 text-lg">
              <strong>Rangoli Metro Art Centre</strong><br />
              MG Road, Bengaluru - 560 001
            </p>
          </div>
          
          {/* Benefits Grid */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">Overall Benefits</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { icon: Activity, title: "Activity-Based Learning", color: "from-pink-500 to-purple-500" },
                { icon: Brain, title: "Enhances Cognitive Skills", color: "from-orange-500 to-red-500" },
                { icon: Zap, title: "Boosts Brain Function", color: "from-blue-500 to-cyan-500" },
                { icon: Lightbulb, title: "Fosters Creativity", color: "from-green-500 to-emerald-500" },
                { icon: Heart, title: "Teaches Patience & Discipline", color: "from-pink-500 to-rose-500" },
                { icon: Users, title: "Enhances Social Skills", color: "from-orange-500 to-yellow-500" },
                { icon: Target, title: "Improves Spatial Skills", color: "from-blue-500 to-indigo-500" },
                { icon: Award, title: "Improves Academic Performance", color: "from-yellow-500 to-amber-500" },
                { icon: BookOpen, title: "Mental Health Benefits", color: "from-gray-500 to-slate-500" },
                { icon: Star, title: "Develops Strategic Thinking", color: "from-green-500 to-teal-500" }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${benefit.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{benefit.title}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Workshop Activities */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">Workshop Activities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Binary Coding Activities", color: "from-purple-500 to-indigo-500" },
                { title: "Math Puzzles", color: "from-blue-500 to-cyan-500" },
                { title: "Trace the Patterns", color: "from-yellow-500 to-orange-500" },
                { title: "Math Messages", color: "from-red-500 to-pink-500" },
                { title: "Numbers", color: "from-blue-600 to-purple-600" },
                { title: "Graphs", color: "from-green-500 to-blue-500" }
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gradient-to-r ${activity.color} rounded-xl p-6 text-white text-center shadow-lg hover:shadow-xl transition-shadow`}
                >
                  <h4 className="font-bold text-lg">{activity.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Features */}
          <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
              <BarChart3 className="w-6 h-6 mr-2 text-orange-600" />
              What's Included
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "250+ Activities",
                "Instructions & Guidelines",
                "Interactive Quiz Sessions",
                "Self-assessment Activities",
                "Practical Uses & Applications",
                "Mobile Rehabilitation Support"
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full"></div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Registration */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold mb-2">Ready to Register?</h3>
              <p className="mb-4">Contact us for registration and more information</p>
              <div className="flex items-center justify-center space-x-2 text-lg font-semibold">
                <Phone className="w-5 h-5" />
                <span>+91 86183 31380</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const NotificationSection = () => {
  const [selectedNotification, setSelectedNotification] = useState(null);
  
  const notifications = [
    {
      id: 1,
      title: "Wonder Workshops",
      subtitle: "Activity Based Workshops for Children",
      preview: "Join PERUMA's comprehensive activity-based learning program designed to enhance cognitive skills, boost brain function, and foster creativity in children through 250+ engaging activities.",
      description: "A complete workshop experience featuring binary coding, math puzzles, pattern recognition, and much more!",
      date: "Saturday, July 12, 2025",
      time: "10:00 AM - 5:00 PM",
      location: "Rangoli Metro Art Centre, MG Road, Bengaluru - 560 001",
      contact: "+91 86183 31380",
      poster: "wonder-workshops-poster.jpg",
    },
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
    <>
      <section id="notifications" className="bg-gradient-to-br from-blue-50 via-white to-orange-50 py-16 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-300 to-orange-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent mb-4">
              LATEST ANNOUNCEMENTS
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Stay updated with our exciting workshops and educational programs designed to nurture young minds
            </p>
          </motion.div>

          <div className="relative">
            {/* Arrows only if more than one notification */}
            {isMultiple && (
              <>
                <div className="absolute -left-6 top-1/2 transform -translate-y-1/2 z-10">
                  <button
                    onClick={() => scroll("left")}
                    className="bg-gradient-to-r from-blue-600 to-orange-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
                    aria-label="Scroll left"
                  >
                    ←
                  </button>
                </div>

                <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 z-10">
                  <button
                    onClick={() => scroll("right")}
                    className="bg-gradient-to-r from-blue-600 to-orange-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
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
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`${
                    isMultiple ? "min-w-[400px] max-w-[400px]" : "w-full max-w-2xl"
                  } flex-shrink-0`}
                >
                  <NotificationCard 
                    notification={note} 
                    onClick={() => setSelectedNotification(note)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Additional Info Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-100"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-blue-900 ml-3">Cognitive Development</h3>
              </div>
              <p className="text-gray-600">Enhance problem-solving skills and logical thinking through interactive activities.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-orange-100"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-orange-900 ml-3">Social Learning</h3>
              </div>
              <p className="text-gray-600">Build teamwork and communication skills in a collaborative environment.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-100"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-blue-900 ml-3">Creative Expression</h3>
              </div>
              <p className="text-gray-600">Unlock creativity through hands-on activities and innovative challenges.</p>
            </motion.div>
          </div>
        </div>
      </section>
      
      <AnimatePresence>
        {selectedNotification && (
          <DetailedModal 
            notification={selectedNotification} 
            onClose={() => setSelectedNotification(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default NotificationSection;