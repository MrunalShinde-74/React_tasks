import { useState } from 'react';
function Task3() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Paragraph
      </button>
      {show && <p>React is a popular tool used to build interactive user interfaces to websites and applications. It allows developers to create engaging and dynamic screens that update smoothly when information changes. Many companies rely on it because it improves performance, makes large projects easier to manage, and encourages a clean, organized way to  build user experiences. Its strong community and rich ecosystem also make it a preferred choice to modern web development.</p>}
    </div>
  );
}
export default Task3;
