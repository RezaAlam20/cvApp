import InputPanel from "./InputPanel";

export default function PracticalExpInfo({ state, uniqueId, handleRemove }) {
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
