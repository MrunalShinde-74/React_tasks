import React, { useState } from "react";
import Task1 from "./Task1";
import Task2 from "./Task2";
import Task3 from "./Task3";
import Task4 from "./Task4";

function App() {
  const [taskNumber, setTaskNumber] = useState(1);

  return (
    <div>
      <button onClick={() => setTaskNumber(1)}>Task 1</button>
      <button onClick={() => setTaskNumber(2)}>Task 2</button>
      <button onClick={() => setTaskNumber(3)}>Task 3</button>
      <button onClick={() => setTaskNumber(4)}>Task 4</button>
      {taskNumber === 1 && <Task1 />}
      {taskNumber === 2 && <Task2 />}
      {taskNumber === 3 && <Task3 />}
      {taskNumber === 4 && <Task4 />}
    </div>
  );
}

export default App;
