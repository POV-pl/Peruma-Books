import React, { useState } from "react";
import NotificationModal from "./NotificationModal";

const NotificationCard = ({ notification }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-4 border hover:shadow-lg transition">
        <h3 className="text-lg font-semibold text-blue-900">
          {notification.title}
        </h3>
        <p className="text-sm text-gray-700 mt-2">{notification.preview}</p>
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 text-sm text-blue-600 hover:underline font-medium"
        >
          View More
        </button>
      </div>

      <NotificationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        notification={notification}
      />
    </>
  );
};

export default NotificationCard;
