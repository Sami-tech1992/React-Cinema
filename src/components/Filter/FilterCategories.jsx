import { useState } from "react";
export function FilterCategories() {
  const [status, setStatus] = useState("Popular");
  let filterCategories = ["Popular", "Novelty", "Featured", "Short films"];
  return (
    <div id="categoryes" className="filter__categoryes anchor">
      <div className="filter__categoryes-flex">
        {filterCategories.map((category, index) => (
          <div
            onClick={() => setStatus(category)}
            className={`filter__categoryes-item ${
              category === status ? "active-category" : ""
            }`}
            key={index}
          >
            <p>{category}</p>
            <span></span>
          </div>
        ))}
        <span></span>
      </div>
    </div>
  );
}
