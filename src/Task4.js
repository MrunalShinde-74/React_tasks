import { useState } from 'react';
function Task4() {
  const [text, setText] = useState("");
  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something!"
      />
      <p>Live text: {text}</p>
    </div>
  );
}
export default Task4;
