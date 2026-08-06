import React from "react";

/**
 * Asking component for proposing the Valentine's Day question.
 *
 * @param {string} gif - The URL or import path of the chosen gif.
 * @param {string} altText - The alt text for the displayed gif.
 * @param {function} handleAccept - Callback function for accepting the proposal.
 * @param {function} handleReject - Callback function for rejecting the proposal.
 * @param {string} noButtonText - The text to be displayed on the rejection button.
 * @param {number} yesScale - Scale factor for the Yes button.
 * @param {number} noScale - Scale factor for the No button.
 * @param {object} noPosition - Inline style object for absolute positioning of the No button.
 * @returns {JSX.Element} JSX element representing the Asking component.
 */
const Asking = ({
  gif,
  altText,
  handleAccept,
  handleReject,
  noButtonText,
  yesScale,
  noScale,
  noPosition,
}) => {
  // Styles for Yes button (growing)
  const yesStyle = {
    transform: `scale(${yesScale})`,
    transition: "transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  };

  // Styles for No button (shrinking & jumping)
  const noStyle = noPosition
    ? {
        ...noPosition,
        transform: `translate(-50%, -50%) scale(${noScale})`,
        transition: "all 0.15s ease-out",
        zIndex: 999,
      }
    : {
        transform: `scale(${noScale})`,
        transition: "all 0.2s ease-out",
      };

  return (
    <>
      {/* Displaying the chosen gif with alt text */}
      <img className="App-gif" src={gif} alt={altText} />
      {/* Asking the special question with personalized name */}
      <p className="App-text">Diệu Linh ơi, cậu có muốn làm người yêu tớ không? ❤️</p>
      <div className="App-buttons-container">
        {/* Button for accepting the proposal */}
        <button
          className="App-button App-button-yes"
          onClick={handleAccept}
          style={yesStyle}
        >
          Đồng ý
        </button>
        {/* Button for rejecting the proposal with dynamic position, size, and text */}
        <button
          className="App-button App-button-no"
          onClick={handleReject}
          onMouseEnter={handleReject}
          onTouchStart={handleReject}
          style={noStyle}
        >
          {noButtonText}
        </button>
      </div>
    </>
  );
};

export default Asking;
