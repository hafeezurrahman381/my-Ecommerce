import { FaUndo, FaSyncAlt, FaExchangeAlt } from "react-icons/fa";
import "./Policy.css";

function Policy() {
  return (
    <div className="policy-container">
      
      <div className="policy-card">
        <FaUndo className="policy-icon" />
        <h1>Easy Exchange Policy</h1>
        <p>We offer hassle free exchange policy.</p>
      </div>

      <div className="policy-card">
        <FaSyncAlt className="policy-icon" />
        <h1>7 Days Return Policy</h1>
        <p>We provide 7 days free return policy.</p>
      </div>

      <div className="policy-card">
        <FaExchangeAlt className="policy-icon" />
        <h1>Best Customer Support</h1>
        <p>We provide 24/7 customer support.</p>
      </div>

    </div>
  );
}

export default Policy;
