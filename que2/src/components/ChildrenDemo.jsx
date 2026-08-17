function Card({ children }) {
  return (
    <div className="card p-3 w-50 shadow-sm">
      {children}
    </div>
  );
}

function ChildrenDemo() {
  return (
    <div className="p-4">
      <h2>Children (Containment) Demo</h2>

      <Card>
        <h4>Card 1</h4>
        <p>This content was passed as children into the Card component.</p>
      </Card>

      <Card>
        <h4>Card 2 — Different content</h4>
        <p>Same Card component, but reused with different children.</p>
      </Card>
    </div>
  );
}

export default ChildrenDemo;