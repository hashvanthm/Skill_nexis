import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Todo from "./pages/Todo.jsx";
import About from "./pages/About.jsx";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/todo">To-Do App</Link>
        <Link to="/about">About</Link>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}
