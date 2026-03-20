import Logo from './Logo';
import LecteurAudio from './LecteurAudio';
import ListeDesTaches from './ListeTaches';

function Accueil() {
  return (
    <div>
      <h2>Page d’accueil</h2>
      <Logo />
      <LecteurAudio />
      <ListeDesTaches />
    </div>
  );
}

export default Accueil;

