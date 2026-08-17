import { useState, useEffect } from 'react';

function StudentTable() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('');
  const [divFilter, setDivFilter] = useState('');
  const [genderFilter, setGenderFilter] = useState('');

  useEffect(() => {
    fetch('/src/data/students.json')
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching students:', err);
        setLoading(false);
      });
  }, []);

  // Apply search + filters together
  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.firstname
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesSemester = semesterFilter === '' || student.semester === Number(semesterFilter);
    const matchesDiv = divFilter === '' || student.div === divFilter;
    const matchesGender = genderFilter === '' || student.gender === genderFilter;

    return matchesSearch && matchesSemester && matchesDiv && matchesGender;
  });

  if (loading) {
    return <p className="p-4">Loading students...</p>;
  }

  return (
    <div className="p-4">
      <h2>Student Table (fetched from students.json)</h2>

      {/* Search box */}
      <input
        type="text"
        placeholder="Search by first name..."
        className="form-control w-50 my-3"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Filter dropdowns */}
      <div className="d-flex gap-3 mb-3">
        <select
          className="form-select w-auto"
          value={semesterFilter}
          onChange={(e) => setSemesterFilter(e.target.value)}
        >
          <option value="">All Semesters</option>
          <option value="3">Semester 3</option>
          <option value="5">Semester 5</option>
          <option value="7">Semester 7</option>
        </select>

        <select
          className="form-select w-auto"
          value={divFilter}
          onChange={(e) => setDivFilter(e.target.value)}
        >
          <option value="">All Divisions</option>
          <option value="A">Div A</option>
          <option value="B">Div B</option>
        </select>

        <select
          className="form-select w-auto"
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      {/* Table */}
      <table className="table table-striped table-bordered w-75">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Semester</th>
            <th>Division</th>
            <th>Gender</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.firstname}</td>
                <td>{student.lastname}</td>
                <td>{student.semester}</td>
                <td>{student.div}</td>
                <td>{student.gender}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;