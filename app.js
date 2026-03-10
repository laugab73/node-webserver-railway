const express = require('express');
const hbs     = require('hbs');
require('dotenv').config();

const app     = express();
const path    = require('path');
const port    = process.env.PORT;

//Handlebars 
hbs.registerPartials(__dirname + '/views/partials');

// TODO require
app.set('view engine', 'hbs'); 

// Apesar de crear el index.html no lo tomo en cuenta
// app.js se le tiene que indicar lo siguiente
// Servir contenido estatico
// asi se usa los miderger express

app.use( express.static('public') );


app.get('/', (req, res) => {
  res.render('home',{
    nombre: 'Laura Santos',
    titulo:' Curso de Node'
  });
})

app.get('/generic', (req, res) => {
  res.render('generic',{
    nombre: 'Laura Santos',
    titulo:' Curso de Node'
  });
  
  //res.sendFile(path.join(__dirname,'/public/generic.html'));
  
});

app.get('/elements', (req, res) => {

  res.render('elements',{
    nombre: 'Laura Santos',
    titulo:' Curso de Node'
  });
  //res.sendFile(path.join(__dirname,'/public/elements.html'));  
})



app.get('/hola-mundo', (req, res) => {
  res.send(' Hola mundo en su respectiva ruta');
})


app.use((req, res) => {
   //res.status(404).sendFile(__dirname + '/public/404.html');
   res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
  //res.status(404).send('404 | Page not found');
});



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});