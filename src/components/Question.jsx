export default function Question({ data, value, onChange }) {

  return (
    <div className="question-box">
      <h4>{data.id}. {data.text}</h4>
      {data.type === "mcq" &&
        data.options.map((opt) => (
          <label key={opt} className="option">
            <input
              type="radio"
              name={"mcq"}
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            {" "}{opt}
          </label>
        ))}
      {data.type === "boolean" && (
        <div style={{display:"flex", gap:"10px"}}>
          <button className={`${value === "True" ? "active" : ""} true-btn`} onClick={() => onChange("True")}>True</button>
          <button className={`${value === "False" ? "active" : ""} false-btn`} onClick={() => onChange("False")}>False</button>
        </div>
      )}
      {data.type === "short" && (
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your answer"
          className="input"
        />
      )}
    </div>
  );
}
