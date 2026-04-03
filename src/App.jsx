import "./App.css";

function GeneralInfo() {
  return (
    <section>
      <InputPanel id="name">First Name:</InputPanel>
      <InputPanel id="lastName">Last Name:</InputPanel>
      <InputPanel id="email">Email:</InputPanel>
      <InputPanel id="phone" type="number">
        Phone Number:
      </InputPanel>
    </section>
  );
}

function PracticalExpInfo() {
  return (
    <section>
      <InputPanel id="companyName">Company Name:</InputPanel>
      <InputPanel id="positionTitle">Positon Title:</InputPanel>
      <InputPanel id="responsibilities" textarea={true}>
        Main Responsibilities:
      </InputPanel>
      <InputPanel id="startDate" type="date">
        Date Joined:
      </InputPanel>
      <InputPanel id="endDate" type="date">
        Date Left:
      </InputPanel>
    </section>
  );
}

function EducationInfo() {
  return (
    <section>
      <InputPanel id="schoolName">School Name:</InputPanel>
      <InputPanel id="studyTitle">Title of Study:</InputPanel>
      <InputPanel id="studyDate" type="date">
        Date of Study:
      </InputPanel>
    </section>
  );
}

function InputPanel({ id, type = "text", children, textarea = false }) {
  let element = <input type={type} id={id}></input>;
  if (textarea) {
    element = <textarea id={id}></textarea>;
  }
  return (
    <div>
      <label htmlFor={id}>
        {children}
        {element}
      </label>
    </div>
  );
}
function App() {
  return (
    <>
      <GeneralInfo />
      <EducationInfo />
      <PracticalExpInfo />
    </>
  );
}

export default App;
