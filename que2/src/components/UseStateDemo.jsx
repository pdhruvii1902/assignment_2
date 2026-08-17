import { useState } from 'react';

function UseStateDemo() {
  const [text, setText] = useState('');

  return (
    <div className="p-4">
      <h2>useState Demo — Controlled Input</h2>
      <input
        type="text"
        className="form-control w-50 my-3"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: <strong>{text}</strong></p>
      <p className="text-muted">
        (Every keystroke triggers a re-render, since it updates state)
      </p>
    </div>
  );
}

export default UseStateDemo;