import React from 'react'
import ReactDOM from 'react-dom/client'
import StudentGradeViewer from './App.jsx' // Make sure this name matches
import '/src/App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StudentGradeViewer /> 
  </React.StrictMode>,
)