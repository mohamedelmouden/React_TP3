function ListeDesTaches() {
  const taches = [
    { id: 1, titre: "Apprendre devoloppement par React" },
    { id: 2, titre: "Créer une application React " },
    { id: 3, titre: "Tester le code etcompiler " }
  ];

  return (
    <ul>
      {taches.map((tache) => (
        <li key={tache.id}>{tache.titre}</li>
      ))}
    </ul>
  );
}

export default ListeDesTaches;