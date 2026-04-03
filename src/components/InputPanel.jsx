import { useState } from "react";

export default function InputPanel({
  id,
  type = "text",
  children,
  textarea = false,
  state,
}) {
  const [value, setValue] = useState("");

  function handleChange(e) {
    setValue(e.target.value);
  }
  let display = state == "idle";
  let element = (
    <input
      type={type}
      id={id}
      value={value}
      onChange={(e) => handleChange(e)}
    ></input>
  );

  if (textarea) {
    element = (
      <textarea
        id={id}
        value={value}
        onChange={(e) => handleChange(e)}
      ></textarea>
    );
  }

  if (display) {
    return (
      <div className="inputContainer" id={id + "-div"}>
        <label htmlFor={id}>{children}</label>
        {element}
      </div>
    );
  } else {
    return (
      <div className="inputContainer" id={id + "-div"}>
        <label htmlFor={id}>{children}</label>
        <p>{value}</p>
      </div>
    );
  }
}
