import { useState } from "react";

function Toggletext() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      {isVisible && <h1>Hello World</h1>}

      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default Toggletext;
