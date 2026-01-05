import { Routes, Route, Link } from 'react-router-dom'
import Hero from './Hero'
import Contact from './Contact'
import AboutMe from './AboutMe'
import Project from './Project'
import Achievements from './Achievements'
import Skills from './Skills'

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/aboutMe">About</Link> | 
        <Link to="/skills">Skills</Link> | 
        <Link to="/project">Projects</Link> | 
        <Link to="/achievements">Achievements</Link> | 
        <Link to="/contact">Contact</Link>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/aboutMe" element={<AboutMe />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/project" element={<Project />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App;
