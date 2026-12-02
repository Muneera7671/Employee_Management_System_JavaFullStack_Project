import { useState, useEffect } from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { Link } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  const [value] = useTypewriter({
    words: ["Details", "Info", "List"],
    loop: true,
    typeSpeed: 120,
    deleteSpeed: 80,
  });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    EmployeeService.getAllEmployees()
      .then((res) => {
        setEmployees(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteEmployee = (id) => {
    EmployeeService.deleteEmployee(id)
      .then(() => {
        loadEmployees();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Pagination Logic
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  const currentRecords = employees.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(employees.length / recordsPerPage);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="container mt-5 pt-5">
      <h3 className="text-center text-warning fw-bold mb-4">
        Employee {value}
        <Cursor />
      </h3>

      <div className="row">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Link to="/add-emp" className="btn btn-warning">
            Add Employee
          </Link>

          <span className="badge bg-info text-dark fs-6">
            Total Employees: {employees.length}
          </span>
        </div>

        <table className="table table-dark table-hover table-bordered shadow-lg">
          <thead className="table-warning text-dark">
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>DOJ</th>
              <th>Dept Name</th>
              <th>Designation</th>
              <th width="220">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentRecords.length > 0 ? (
              currentRecords.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.doj}</td>
                  <td>{employee.dept?.deptName}</td>
                  <td>{employee.dept?.designation}</td>
                  <td>
                    <Link
                      to={`/update-emp/${employee.id}`}
                      className="btn btn-secondary btn-sm"
                    >
                      Update
                    </Link>

                    <button
                      className="btn btn-danger btn-sm ms-2"
                      onClick={() => deleteEmployee(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No Employees Found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Footer */}
        {employees.length > 0 && (
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-light">
              Showing {firstIndex + 1} -{" "}
              {Math.min(lastIndex, employees.length)} of{" "}
              {employees.length} Employees
            </div>

            <nav>
              <ul className="pagination mb-0">

                {/* Previous */}
                <li
                  className={`page-item ${
                    currentPage === 1 ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>
                </li>

                {/* Page Numbers */}
                {pageNumbers.map((number) => (
                  <li
                    key={number}
                    className={`page-item ${
                      currentPage === number ? "active" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(number)}
                    >
                      {number}
                    </button>
                  </li>
                ))}

                {/* Next */}
                <li
                  className={`page-item ${
                    currentPage === totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </li>

              </ul>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeList;










