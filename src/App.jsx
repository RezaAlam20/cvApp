import { useState } from "react";
import "./App.css";

function GeneralInfo({ state }) {
  return (
    <section id="generalInfo" className="box">
      <h2>General Information</h2>
      <InputPanel id="name" state={state}>
        First Name
      </InputPanel>
      <InputPanel id="lastName" state={state}>
        Last Name
      </InputPanel>
      <InputPanel id="email" type="email" state={state}>
        Email
      </InputPanel>
      <InputPanel id="phone" type="number" state={state}>
        Phone Number
      </InputPanel>
    </section>
  );
}

function PracticalExpInfo({ state, uniqueId, handleRemove }) {
  function handleBtn(e) {
    e.preventDefault();
    handleRemove(uniqueId);
  }
  return (
    <section id="practicalInfo" className="box">
      <h2>Work Experiences</h2>
      <InputPanel id="companyName" state={state}>
        Company Name
      </InputPanel>
      <InputPanel id="positionTitle" state={state}>
        Positon Title
      </InputPanel>

      <InputPanel id="startDate" type="date" state={state}>
        Date Joined
      </InputPanel>
      <InputPanel id="endDate" type="date" state={state}>
        Date Left
      </InputPanel>
      <InputPanel id="responsibilities" textarea={true} state={state}>
        Main Responsibilities
      </InputPanel>
      {state == "idle" ? (
        <button id="removeExp" onClick={(e) => handleBtn(e)}>
          X
        </button>
      ) : null}
    </section>
  );
}

function EducationInfo({ state, uniqueId, handleRemove }) {
  function handleBtn(e) {
    e.preventDefault();
    handleRemove(uniqueId);
  }
  return (
    <>
      <section id="educationInfo" className={`box ${uniqueId}`}>
        <h2>Education</h2>
        <InputPanel id="schoolName" state={state}>
          School Name
        </InputPanel>
        <InputPanel id="studyTitle" state={state}>
          Title of Study
        </InputPanel>
        <InputPanel id="studyDate" type="date" state={state}>
          Start Date
        </InputPanel>
        <InputPanel id="studyDateEnd" type="date" state={state}>
          Finish Date
        </InputPanel>
        {state == "idle" ? (
          <button id="removeEdu" onClick={(e) => handleBtn(e)}>
            X
          </button>
        ) : null}
      </section>
    </>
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

function App() {
  const [state, setState] = useState("idle");
  const [eduList, setEduList] = useState([]);
  const [expList, setExpList] = useState([]);
  function handleSubmit(e) {
    e.preventDefault();
    setState("submitted");
  }
  function handleEdit(e) {
    e.preventDefault();
    setState("idle");
  }
  function handleEduAdd(e) {
    e.preventDefault();
    setEduList([...eduList, { uniqueId: crypto.randomUUID() }]);
  }
  function handleRemove(id) {
    setEduList(eduList.filter((item) => item.uniqueId !== id));
    setExpList(expList.filter((item) => item.uniqueId !== id));
  }
  function handleExpAdd(e) {
    e.preventDefault();
    setExpList([...expList, { uniqueId: crypto.randomUUID() }]);
  }

  return (
    <form>
      <GeneralInfo state={state} />
      {eduList.map((item) => {
        return (
          <EducationInfo
            state={state}
            uniqueId={item.uniqueId}
            key={item.uniqueId}
            handleRemove={handleRemove}
          ></EducationInfo>
        );
      })}
      {expList.map((item) => {
        return (
          <PracticalExpInfo
            state={state}
            uniqueId={item.uniqueId}
            handleRemove={handleRemove}
          ></PracticalExpInfo>
        );
      })}
      <div>
        <button type="submit" onClick={(e) => handleSubmit(e)}>
          Submit
        </button>
        <button onClick={(e) => handleEdit(e)}>edit</button>
        <button onClick={(e) => handleEduAdd(e)}>add education</button>
        <button onClick={(e) => handleExpAdd(e)}>add experience</button>
      </div>
    </form>
  );
}

export default App;
