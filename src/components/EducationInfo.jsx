import InputPanel from "./InputPanel";
export default function EducationInfo({ state, uniqueId, handleRemove }) {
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
