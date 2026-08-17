import { Link } from 'react-router-dom';

function Home() {
  const features = [
    { path: '/conditional', label: 'Conditional Rendering' },
    { path: '/list', label: 'List Rendering' },
    { path: '/nested', label: 'Nested Components' },
    { path: '/children', label: 'Children (Containment)' },
    { path: '/counter', label: 'Counter' },
    { path: '/usestate', label: 'useState Demo' },
    { path: '/useref', label: 'useRef Demo' },
    { path: '/clock', label: 'Digital Clock' },
    { path: '/manual-form', label: 'Manual Form Validation' },
    { path: '/library-form', label: 'Library Form Validation' },
    { path: '/employees', label: 'Employee Table' },
    { path: '/students', label: 'Student Table (Search + Filter)' },
  ];

  return (
    <div className="p-4">
      <h1>BookNest React Assignment Dashboard</h1>
      <p className="text-muted">Click any card below to view that component in action.</p>

      <div className="row mt-4">
        {features.map((f) => (
          <div className="col-md-4 mb-3" key={f.path}>
            <Link to={f.path} className="text-decoration-none">
              <div className="card p-3 shadow-sm h-100">
                <h5 className="mb-0">{f.label}</h5>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;