import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const NotificationModal = ({ isOpen, onClose, notification }) => {
  if (!notification) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Poster */}
            <img
              src={notification.poster}
              alt="Event Poster"
              className="w-full h-auto object-cover rounded-t-lg"
            />

            {/* Content */}
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h2 className="text-2xl font-semibold text-blue-900">
                  {notification.title}
                </h2>
                <button
                  onClick={onClose}
                  className="ml-4 text-white bg-blue-600 hover:bg-blue-700 transition-colors w-9 h-9 flex items-center justify-center rounded-full shadow-md text-xl"
                  aria-label="Close modal"
                >
                  ×
                </button>
              </div>

              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <p>
                  <strong>Date:</strong> {notification.date}
                </p>
                <p>
                  <strong>Time:</strong> {notification.time}
                </p>
                <p>
                  <strong>Location:</strong> {notification.location}
                </p>
                <p className="mt-4 text-base">{notification.description}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotificationModal;
