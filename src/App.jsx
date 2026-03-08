import { useState } from 'react';
import './App.css';

const MOCK_STUDENTS = [
  {
    id: 1,
    name: "Manuel Cedric Goco",
    program: "BS in Information Technology",
    semesters: [
      {
        term: "First Semester", year: "2024-2025",
        grades: [
          { code: "MB04681", subject: "Computer Programming 1", score: 74 },
          { code: "MB04683", subject: "Introduction to Computing", score: 94 },
          { code: "MB04000", subject: "Information Technology Fundamentals", score: 89 },
          { code: "MBO4667", subject: "Web Systems and Technology", score: 72 },
          { code: "MBO4661", subject: "Mathematics in the Modern World", score: 87 },
          { code: "MBO4662", subject: "Understanding the Self", score: 90 },
          { code: "MBO4663", subject: "Filipino 1: Kontekstualisadong Komunikasyon sa Filipino", score: 93 },
        ]
      },

      {
        term: "Second Semester", year: "2024-2025",
        grades: [
          { code: "MBO4675", subject: "Computer Programming 2", score: 71 },
          { code: "MBO4676", subject: "Discrete Mathematics", score: 94 },
          { code: "MBO4677", subject: "Introduction to Human Computer Interaction", score: 94 },
          { code: "MBO4672", subject: "Reading in Philippine History", score: 91 },
          { code: "MBO4673", subject: "Purposive Communication", score: 90 },
          { code: "MBO4674", subject: "Filipino 2: Filipino sa Iba&#039;t-ibang Disiplina", score: 91 },
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Sheryn Cacal",
    program: "BS in Information Technology",
    semesters: [
      {
        term: "First Semester", year: "2024-2025",
        grades: [
          { code: "MB04681", subject: "Science, Technology, and Society", score: 74 },
          { code: "MB04683", subject: "Introduction to Computing", score: 94 },
          { code: "MB04000", subject: "Information Technology Fundamentals", score: 98 },
          { code: "MBO4667", subject: "Ethics", score: 96 },
          { code: "MBO4661", subject: "Mathematics in the Modern World", score: 88 },
          { code: "MBO4662", subject: "Understanding the Self", score: 85 },
          { code: "MBO4663", subject: "Integrative Programming and Technologies", score: 91 },
        ]
      },

      {
        term: "Second Semester", year: "2024-2025",
        grades: [
          { code: "MBO4675", subject: "Computer Programming 2", score: 72 },
          { code: "MBO4676", subject: "Discrete Mathematics", score: 99 },
          { code: "MBO4677", subject: "Introduction to Human Computer Interaction", score: 88 },
          { code: "MBO4672", subject: "Reading in Philippine History", score: 63 },
          { code: "MBO4673", subject: "Purposive Communication", score: 79 },
          { code: "MBO4674", subject: "Filipino 2: Filipino sa Iba&#039;t-ibang Disiplina", score: 82 },
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Aey Balderas",
    program: "BS in Information Technology",
    semesters: [
      {
        term: "First Semester", year: "2024-2025",
        grades: [
          { code: "MB04681", subject: "Computer Programming 1", score: 77 },
          { code: "MB04683", subject: "Introduction to Computing", score: 99 },
          { code: "MB04000", subject: "Information Technology Fundamentals", score: 67 },
          { code: "MBO4667", subject: "Web Systems and Technology", score: 74 },
          { code: "MBO4661", subject: "Mathematics in the Modern World", score: 88 },
          { code: "MBO4662", subject: "Understanding the Self", score: 88 },
          { code: "MBO4663", subject: "Filipino 1: Kontekstualisadong Komunikasyon sa Filipino", score: 95 },
        ]
      },

      {
        term: "Second Semester", year: "2024-2025",
        grades: [
          { code: "MBO4675", subject: "CPhilippine Literature", score: 91 },
          { code: "MBO4676", subject: "Discrete Mathematics", score: 95 },
          { code: "MBO4677", subject: "Introduction to Human Computer Interaction", score: 96 },
          { code: "MBO4672", subject: "Reading in Philippine History", score: 92 },
          { code: "MBO4673", subject: "Advance Database Systems", score: 93 },
          { code: "MBO4674", subject: "Filipino 2: Filipino sa Iba&#039;t-ibang Disiplina", score: 73 },
        ]
      }
    ]
  },
  {
    id: 4,
    name: "Maria Glaiza De Real",
    program: "BS in Information Technology",
    semesters: [
      {
        term: "First Semester", year: "2024-2025",
        grades: [
          { code: "MB04681", subject: "Computer Programming 1", score: 74 },
          { code: "MB04683", subject: "Introduction to Computing", score: 90 },
          { code: "MB04000", subject: "Information Technology Fundamentals", score: 88 },
          { code: "MBO4667", subject: "Web Systems and Technology", score: 84 },
          { code: "MBO4661", subject: "Mathematics in the Modern World", score: 73},
          { code: "MBO4662", subject: "Understanding the Self", score: 91 },
          { code: "MBO4663", subject: "Filipino 1: Kontekstualisadong Komunikasyon sa Filipino", score: 95 },
        ]
      },

      {
        term: "Second Semester", year: "2024-2025",
        grades: [
          { code: "MBO4675", subject: "Computer Programming 2", score: 87 },
          { code: "MBO4676", subject: "Discrete Mathematics", score: 86 },
          { code: "MBO4677", subject: "Event Driven Programming", score: 71 },
          { code: "MBO4672", subject: "Reading in Philippine History", score: 95 },
          { code: "MBO4673", subject: "Purposive Communication", score: 94 },
          { code: "MBO4674", subject: "Networking 1", score: 92 },
        ]
      }
    ]
  },
  {
    id: 5,
    name: "Ellymarx Regis Anahaw",
    program: "BS in Information Technology",
    semesters: [
      {
        term: "First Semester", year: "2024-2025",
        grades: [
          { code: "MB04681", subject: "Object-Oriented Programming", score: 97 },
          { code: "MB04683", subject: "Introduction to Computing", score: 95 },
          { code: "MB04000", subject: "Fundamentals of Database Systems", score: 82 },
          { code: "MBO4667", subject: "Web Systems and Technology", score: 74 },
          { code: "MBO4661", subject: "Mathematics in the Modern World", score: 85 },
          { code: "MBO4662", subject: "PATHFit 4", score: 96 },
          { code: "MBO4663", subject: "Filipino 1: Kontekstualisadong Komunikasyon sa Filipino", score: 97 },
        ]
      },

      {
        term: "Second Semester", year: "2024-2025",
        grades: [
          { code: "MBO4675", subject: "CArt Appreciation", score: 96 },
          { code: "MBO4676", subject: "Discrete Mathematics", score: 98 },
          { code: "MBO4677", subject: "Introduction to Human Computer Interaction", score: 72 },
          { code: "MBO4672", subject: "Reading in Philippine History", score: 77 },
          { code: "MBO4673", subject: "	Platform Technologies", score: 69 },
          { code: "MBO4674", subject: "Filipino 2: Filipino sa Iba&#039;t-ibang Disiplina", score: 81 },
        ]
      }
    ]
  }
];

export default function StudentGradeViewer() {
  const [students] = useState(MOCK_STUDENTS);
  const [selectedStudent, setSelectedStudent] = useState(students[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const sidebarStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatus = (score) => (score >= 75 ? "PASSED" : "FAILED");

  return (
    <div className="viewer-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo-container">
          <div className="logo-badge">GV</div>
          <h1 className="text-white font-bold">Student Grade Viewer</h1>
        </div>
        
        <input
          type="text"
          placeholder="Search Student Name..."
          className="search-input"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </nav>

      <div className="layout-wrapper">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-card">
            <div className="sidebar-header">
                <span>Student Directory</span>
                <span className="bg-slate-200 px-2 py-0.5 rounded text-slate-700">{sidebarStudents.length}</span>
            </div>
            <ul className="student-list">
              {sidebarStudents.map(student => (
                <li
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className={`student-item ${selectedStudent.id === student.id ? 'active' : 'hover:bg-slate-100'}`}
                >
                  <p className="text-sm truncate">{student.name}</p>
                  <p className={`text-[10px] ${selectedStudent.id === student.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                    {student.id} • {student.program.split(' ').pop()}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-content">
          <header className="profile-header">
            <div>
              <p className="text-blue-600 font-bold text-xs uppercase tracking-widest">{selectedStudent.program}</p>
              <h2 className="text-3xl font-bold">{selectedStudent.name}</h2>
            </div>
            
            <div className="filter-pill-box">
              {["All", "PASSED", "FAILED"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                >
                  {status}
                </button>
              ))}
            </div>
          </header>

          {selectedStudent.semesters.map((sem, sIdx) => {
            const filteredStudents = students.filter(student => 
            student.name.toLowerCase().includes(searchTerm.toLowerCase())
              );
            const displayedGrades = sem.grades.filter(grade => {
              const gradeStatus = getStatus(grade.score);
              return statusFilter === "All" || gradeStatus === statusFilter;
            });

            return (
              <div key={sIdx} className="semester-card">
                <div className="semester-header">
                  <div>
                    <h3 className="font-bold text-slate-800">{sem.term}</h3>
                    <p className="text-xs text-slate-500">School Year: {sem.year}</p>
                  </div>
                  <div className="gwa-badge">
                    GWA: {(sem.grades.reduce((a, b) => a + b.score, 0) / sem.grades.length).toFixed(2)}
                  </div>
                </div>

                <table className="grade-table">
                  <thead>
                    <tr>
                      <th className="th">#</th>
                      <th className="th">CODE</th>
                      <th className="th">SUBJECT DESCRIPTION</th>
                      <th className="th">GRADE</th>
                      <th className="th" style={{textAlign: 'right'}}>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedGrades.map((grade, gIdx) => (
                      <tr key={gIdx} className="hover:bg-slate-50 transition">
                        <td className="td text-slate-400 font-mono text-xs">{gIdx + 1}</td>
                        <td className="td font-bold text-slate-700">{grade.code}</td>
                        <td className="td text-slate-600 uppercase text-xs font-medium">{grade.subject}</td>
                        <td className="td font-bold text-slate-900">{grade.score}</td>
                        <td className="td" style={{textAlign: 'right'}}>
                          <span className={`status-badge ${getStatus(grade.score) === "PASSED" ? 'passed' : 'failed'}`}>
                            {getStatus(grade.score)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </main>
      </div>
    </div>
  );
}