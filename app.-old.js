const http = require('http');


http.createServer((req, res) => {

//res.writeHead(200,{ 'Content-Type': 'application/json'} )
// archivo delimitado por , 

//Segundo ejemplo

// 2 res.setHeader('Content-Disposition', 'attachment; filename=lista.csv');
// 2 res.writeHead(200,{ 'Content-Type': 'application/csv'} )

/*const persona ={
  id:1,
  nombre : 'Laura'

}
res.write (JSON.stringify( persona));
res.end();  

*/

/* Segundo ejemplo
res.write ('id, nombre');
res.write ('1, Ferando');
res.write ('2, Maria');
res.write ('3, Juan');
res.write ('4, Pedro');
*/
// Express

res.write('Hola Mundo')
res.end();


})
.listen( 8080 );

console.log('Escuchando el puerto', 8080);