const express = require('express');
const app = express();

// On utilise une variable d'environnement pour le port (pratique pour Docker/K8s)
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, CI/CD avec Jenkins, Docker et Kubernetes !');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
