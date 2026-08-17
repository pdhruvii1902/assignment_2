function Address({ city, state }) {
  return (
    <div className="border p-2 mt-2">
      <p>City: {city}</p>
      <p>State: {state}</p>
    </div>
  );
}

function StudentInfo() {
  return (
    <div className="border p-3">
      <h4>Student: Dhruvi Patel</h4>
      <p>Course: MSc IT</p>
      {/* Nested component used here */}
      <Address city="Surat" state="Gujarat" />
    </div>
  );
}

function NestedDemo() {
  return (
    <div className="p-4">
      <h2>Nested Components Demo</h2>
      <StudentInfo />
    </div>
  );
}

export default NestedDemo;