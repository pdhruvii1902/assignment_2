import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import ConditionalDemo from './components/ConditionalDemo';
import ListDemo from './components/ListDemo';
import NestedDemo from './components/NestedDemo';
import ChildrenDemo from './components/ChildrenDemo';
import Counter from './components/Counter';
import UseStateDemo from './components/UseStateDemo';
import UseRefDemo from './components/UseRefDemo';
import DigitalClock from './components/DigitalClock';
import ManualForm from './components/ManualForm';
import LibraryForm from './components/LibraryForm';
import EmployeeTable from './components/EmployeeTable';
import StudentTable from './components/StudentTable';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/conditional" element={<ConditionalDemo />} />
          <Route path="/list" element={<ListDemo />} />
          <Route path="/nested" element={<NestedDemo />} />
          <Route path="/children" element={<ChildrenDemo />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/usestate" element={<UseStateDemo />} />
          <Route path="/useref" element={<UseRefDemo />} />
          <Route path="/clock" element={<DigitalClock />} />
          <Route path="/manual-form" element={<ManualForm />} />
          <Route path="/library-form" element={<LibraryForm />} />
          <Route path="/employees" element={<EmployeeTable />} />
          <Route path="/students" element={<StudentTable />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;