import { useRef } from 'react';

function UseRefDemo() {
  const inputRef = useRef(null);

  function handleShowValue() {
    alert('Input value is: ' + inputRef.current.value);
  }

  function handleFocus() {
    inputRef.current.focus();
  }

  return (
    <div className="p-4">
      <h2>useRef Demo — Uncontrolled Input</h2>
      <input
        type="text"
        className="form-control w-50 my-3"
        placeholder="Type something..."
        ref={inputRef}
      />
      <button className="btn btn-primary mx-2" onClick={handleShowValue}>
        Show Value (alert)
      </button>
      <button className="btn btn-outline-primary mx-2" onClick={handleFocus}>
        Focus Input
      </button>
      <p className="text-muted mt-3">
        (Typing here does NOT trigger a re-render — React isn't tracking every keystroke)
      </p>
    </div>
  );
}

export default UseRefDemo;