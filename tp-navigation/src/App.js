import './App.css';
import Conection from './Connexion';
import { Routes, Route, Link } from 'react-router-dom';
import ListeDesTaches from './ListeTaches';
import Accueil from './Accueil';
import Apropos from './Apropos';


function App() {
  return (
    <div>
      <h1 className="titre">Mon Application React</h1>
      <nav>
        <Link to="/">Accueil</Link> |{" "}
        <Link to="/apropos">a propos</Link>
      </nav>
      <Conection />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
      </Routes>
    </div>
  );
}
export default App;