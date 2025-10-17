import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import FormPage from "./pages/FormPage";
import HomePage from "./pages/HomePage";
import PregnantForm from "./pages/PregnantForm";
import TugasForm from "./pages/TugasForm";

const App = () => {
  return (
    <div className="app">
      <header className="app__header">
        <nav className="app__nav">
          <Link to="/">Home</Link>
          <Link to="/form">Form</Link>
          <Link to="/pregnant">Pregnant</Link>
          <Link to="/tugas-form">Tugas Form</Link>
        </nav>
      </header>
      <main className="app__content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/form" element={<FormPage />} />
          <Route path="/pregnant" element={<PregnantForm />} />
          <Route path="/tugas-form" element={<TugasForm />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
