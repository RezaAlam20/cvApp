import { useState } from "react";
import "./App.css";
import GeneralInfo from "./components/GeneralInfo";
import PracticalExpInfo from "./components/PracticalExpInfo";
import EducationInfo from "./components/EducationInfo";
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
            key={item.uniqueId}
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
