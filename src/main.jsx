/* eslint-disable react/prop-types */
const Input = ({ value, handleChange, hint }) => {
  const rest = hint ? hint.slice(value.length) : "";

  return (
    <div className="input">
      <label htmlFor="input">
        <span className="typed">{value}</span>
        {rest}
      </label>
      <input type="text" id="input" value={value} onChange={handleChange} />
    </div>
  );
};

export default Input;
