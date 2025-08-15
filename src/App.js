import React from "react";
import UserInfo from "./UserInfo";

function App() {
  const name = "Vuong Tung Lam";
  const age = 30;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Props</h1>
      <UserInfo name={name} age={age} />
    </div>
  );
}

export default App;
