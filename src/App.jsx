import { useState } from "react";
import "./App.css";

function GeneralInfo({ state }) {
  return (
    <section id="generalInfo">
      <InputPanel id="name" state={state}>
        First Name:
      </InputPanel>
      <InputPanel id="lastName" state={state}>
        Last Name:
      </InputPanel>
      <InputPanel id="email" type="email" state={state}>
        Email:
      </InputPanel>
      <InputPanel id="phone" type="number" state={state}>
        Phone Number:
      </InputPanel>
    </section>
  );
}

function PracticalExpInfo({ state }) {
  return (
    <section id="practicalInfo">
      <InputPanel id="companyName" state={state}>
        Company Name:
      </InputPanel>
      <InputPanel id="positionTitle" state={state}>
        Positon Title:
      </InputPanel>
      <InputPanel id="responsibilities" textarea={true} state={state}>
        Main Responsibilities:
      </InputPanel>
      <InputPanel id="startDate" type="date" state={state}>
        Date Joined:
      </InputPanel>
      <InputPanel id="endDate" type="date" state={state}>
        Date Left:
      </InputPanel>
    </section>
  );
}

function EducationInfo({ state }) {
  return (
    <section id="educationInfo">
      <InputPanel id="schoolName" state={state}>
        School Name:
      </InputPanel>
      <InputPanel id="studyTitle" state={state}>
        Title of Study:
      </InputPanel>
      <InputPanel id="studyDate" type="date" state={state}>
        Date of Study:
      </InputPanel>
    </section>
  );
}

function InputPanel({ id, type = "text", children, textarea = false, state }) {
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
      <div>
        <label htmlFor={id}>
          {children}
          {element}
        </label>
      </div>
    );
  } else {
    return (
      <div>
        <label htmlFor={id}>
          {children}
          {value}
        </label>
      </div>
    );
  }
}

function App() {
  const [state, setState] = useState("idle");
  function handleSubmit(e) {
    e.preventDefault();
    setState("submitted");
  }
  function handleEdit(e) {
    e.preventDefault();
    setState("idle");
  }
  return (
    <form>
      <GeneralInfo state={state} />
      <EducationInfo state={state} />
      <PracticalExpInfo state={state} />
      <button type="submit" onClick={(e) => handleSubmit(e)}>
        Submit
      </button>
      <button onClick={(e) => handleEdit(e)}>edit</button>
    </form>
  );
}

export default App;
