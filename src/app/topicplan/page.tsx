"use client"; // Add this line at the very top

import React, { useState, useRef } from "react";

function Page() {
  const showTitleTopic = [
    "NotebookProject",
    "Computer Science",
    "Quote of Jokes",
    "Anime Characters",
  ];

  const [showMessage, setShowMessage] = useState(false); // For hover effect
  const [showPopup, setShowPopup] = useState(false); // For the popup on click
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 }); // Position of popup

  const pTagRef = useRef<HTMLParagraphElement>(null);
  // Reference for the "this is good" <p> tag

  // Handle hover to show the "click me please" message
  const handleMouseEnter = () => {
    setShowMessage(true);
  };

  const handleMouseLeave = () => {
    setShowMessage(false);
  };

  // Handle click to show popup at the bottom of the p tag
  const handleClick = () => {
    if (pTagRef.current) {
      const pTagRect = pTagRef.current.getBoundingClientRect();
      setPopupPosition({
        top: pTagRect.top + window.scrollY + 5, // Align the top of the popup with the top of the p tag
        left: pTagRect.right + window.scrollX + 180, // Align the popup to the left of the p tag
      });
    }
    setShowPopup(true);
  };

  // Close popup
  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="bg-plan min-h-screen bg-cover bg-center flex flex-col items-center">
      <div
        ref={pTagRef} // Reference to the p tag
        className="text-center text-green-500 font-bold text-3xl p-4"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        Welcome to Topic Plan
        {/* Show the message on hover */}
        {showMessage && (
          <div className="relative h-2">
            <span className="cursor-pointer bg-green-500 border-2 border-red-500 relative bottom-7 left-[260px] text-red-500 p-2 rounded-md text-lg">
              What is topic plan?
            </span>
          </div>
        )}
      </div>

      {/* Popup */}
      {showPopup && (
        <div
          style={{
            position: "absolute",
            top: `${popupPosition.top}px`,
            left: `${popupPosition.left}px`,
            backgroundColor: "#17ba5c",
            color: "white",
            padding: "10px",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            width: "350px", // You can adjust the width as needed
            border: "2px solid red",
          }}
        >
          <div className="relative">
            <div className="text-center p-2">Topic plan</div>
            <div>
              Topic plan is the interesting topic that going to be implement in
              the website.
            </div>
            {/* Close button */}
            <button
              onClick={handleClosePopup}
              style={{
                position: "absolute",
                top: "-12px",
                right: "-11px",
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                backgroundColor: "red",
                color: "white",
                fontSize: "12px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              X
            </button>
          </div>
        </div>
      )}

      <div className="border-2 border-red-600 mt-14 w-4/5 min-h-screen flex">
        <div className="w-full border">
          <div className="border-b-2 border-red-600 text-center font-bold p-3 text-red-500">
            The Future Topic Plan
          </div>
          <div className="grid grid-cols-6 p-4 place-items-center gap-x-4 gap-y-4 ">
            {showTitleTopic.map((title, index) => {
              return (
                <div
                  key={index}
                  className="border border-green-400 bg-green-400 rounded-lg p-2 text-center font-bold w-30"
                >
                  {title}
                </div>
              );
            })}

            {/* <div className="border border-green-400 bg-green-400 rounded-lg p-2 text-center font-bold">
              NotebookProject
            </div>
            <div className="border border-green-400 bg-green-400 rounded-lg p-2 text-center font-bold">
              Computer Science
            </div>
            <div className="border border-green-400 bg-green-400 rounded-lg p-2 text-center font-bold">
              Quote of Jokes
            </div>
            <div className="border border-green-400 bg-green-400 rounded-lg p-2 text-center font-bold">
              Interesting Characters
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
