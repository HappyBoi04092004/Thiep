import React, { useState } from "react";
import "./App.css";
import Success from "./components/Success";
import Asking from "./components/Asking";
import flowerBear from "./flowerBear.gif";
import madBear from "./madBear.gif";

/**
 * Main App component managing the Valentine's Day proposal.
 *
 * @returns {JSX.Element} JSX element representing the App component.
 */
const App = () => {
  // State to track acceptance and rejection
  const [accepted, setAccepted] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [noButtonText, setNoButtonText] = useState("Không");
  const [lastRejectedIndex, setLastRejectedIndex] = useState(-1);
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);
  const [noPosition, setNoPosition] = useState(null);

  // Handler for accepting the proposal
  const handleAccept = () => {
    setAccepted(true);
  };

  // Handler for rejecting the proposal (button runs away and changes size)
  const handleReject = () => {
    setRejected(true);
    
    // Calculate random position on the screen
    // Keeping it between 15% and 85% to ensure it stays visible on viewport
    const randomTop = Math.floor(Math.random() * 60) + 20; // 20vh to 80vh
    const randomLeft = Math.floor(Math.random() * 60) + 20; // 20vw to 80vw
    
    setNoPosition({
      position: "fixed",
      top: `${randomTop}vh`,
      left: `${randomLeft}vw`,
    });

    // Update scales: shrink No, grow Yes
    setNoScale((prev) => Math.max(prev - 0.1, 0.25)); // Cap minimum scale at 0.25
    setYesScale((prev) => Math.min(prev + 0.2, 3.5));  // Cap maximum scale at 3.5

    // Array of funny Vietnamese rejection messages
    const rejectionTexts = [
      "Cậu chắc chưa? 🥺",
      "Nghĩ lại đi mà... 💖",
      "Hứa là sẽ thương tớ mà 🥺",
      "Không được chọn cái này đâu nha! 😜",
      "Tớ buồn lắm đó 😢",
      "Ơ kìa Diệu Linh...",
      "Đồng ý đi thuiii 👉👈",
      "Nút này bị hỏng rùi, đừng ấn 🤫",
      "Lêu lêu không ấn được đâu 🤪",
      "Năn nỉ cậu đóooo 🥺"
    ];

    // Randomly select a rejection message
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * rejectionTexts.length);
    } while (randomIndex === lastRejectedIndex);

    setLastRejectedIndex(randomIndex);
    setNoButtonText(rejectionTexts[randomIndex]);
  };

  return (
    <div className="App">
      <div className="App-body">
        {/* Asking to be my Valentine */}
        {!accepted && (
          <Asking
            gif={rejected ? madBear : flowerBear}
            altText={rejected ? "Rejected Bear" : "I love you Bear"}
            handleAccept={handleAccept}
            handleReject={handleReject}
            noButtonText={noButtonText}
            yesScale={yesScale}
            noScale={noScale}
            noPosition={noPosition}
          />
        )}

        {/* She said YES! */}
        {accepted && <Success />}
      </div>
    </div>
  );
};

export default App;
