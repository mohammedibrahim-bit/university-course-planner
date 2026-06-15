import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [courses, setCourses] = useState(() => {
    const savedCourses = localStorage.getItem("courses");
    return savedCourses ? JSON.parse(savedCourses) : [];
  });

  const [course, setCourse] = useState({
    name: "",
    credits: "",
    grade: "A",
    day: "",
    time: ""
  });

  const gradePoints = {
    A: 4.0,
    B: 3.0,
    C: 2.0,
    D: 1.0,
    F: 0.0
  };

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  const addCourse = () => {
    if (!course.name || !course.credits) {
      alert("Please enter course name and credits");
      return;
    }

    setCourses([...courses, course]);

    setCourse({
      name: "",
      credits: "",
      grade: "A",
      day: "",
      time: ""
    });
  };

  const deleteCourse = (index) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const totalCredits = courses.reduce(
    (sum, c) => sum + Number(c.credits),
    0
  );

  const gpa =
    totalCredits === 0
      ? 0
      : courses.reduce(
          (sum, c) => sum + gradePoints[c.grade] * Number(c.credits),
          0
        ) / totalCredits;

  const gpaPercent = (gpa / 4) * 100;

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <aside className="sidebar">
        <h2>Course Planner</h2>
        <p>Dashboard</p>
        <p>Courses</p>
        <p>GPA Calculator</p>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </aside>

      <main className="main">
        <h1>University Course Planner</h1>

        <div className="summary">
          <div>
            <h3>Total Courses</h3>
            <h2>{courses.length}</h2>
          </div>

          <div>
            <h3>Total Credits</h3>
            <h2>{totalCredits}</h2>
          </div>

          <div>
            <h3>Current GPA</h3>
            <h2>{gpa.toFixed(2)}</h2>
          </div>
        </div>

        <div className="gpa-card">
          <h3>GPA Progress</h3>
          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${gpaPercent}%` }}
            ></div>
          </div>
          <p>{gpa.toFixed(2)} / 4.00</p>
        </div>

        <div className="card">
          <input
            type="text"
            placeholder="Course name"
            value={course.name}
            onChange={(e) =>
              setCourse({ ...course, name: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Credits"
            value={course.credits}
            onChange={(e) =>
              setCourse({ ...course, credits: e.target.value })
            }
          />

          <select
            value={course.grade}
            onChange={(e) =>
              setCourse({ ...course, grade: e.target.value })
            }
          >
            <option>A</option>
            <option>B</option>
            <option>C</option>
            <option>D</option>
            <option>F</option>
          </select>

          <input
            type="text"
            placeholder="Day e.g. Monday"
            value={course.day}
            onChange={(e) =>
              setCourse({ ...course, day: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Time e.g. 10:00 - 12:00"
            value={course.time}
            onChange={(e) =>
              setCourse({ ...course, time: e.target.value })
            }
          />

          <button onClick={addCourse}>Add Course</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Credits</th>
              <th>Grade</th>
              <th>Day</th>
              <th>Time</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((c, index) => (
              <tr key={index}>
                <td>{c.name}</td>
                <td>{c.credits}</td>
                <td>{c.grade}</td>
                <td>{c.day}</td>
                <td>{c.time}</td>
                <td>
                  <button onClick={() => deleteCourse(index)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default App;