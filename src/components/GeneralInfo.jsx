import InputPanel from "./InputPanel";

export default function GeneralInfo({ state }) {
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
