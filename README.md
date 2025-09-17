Esto es un CRUD con Express

Primero insalar dependencias con: npm install

Luego iniciar con: npm start
Debería aparecer -> Server running at http://localhost:3000

Se puede probar con Postman:

Metodo GET ->	    http://localhost:3000/hello/get ->	Devuelve "Hello, World!"

Metodo POST ->	    http://localhost:3000/hello ->      Devuelve "Created item"

Metodo PUT ->	    http://localhost:3000/hello/2 ->	Devuelve "Updated item with id: 2"

Metodo DELETE ->	http://localhost:3000/hello/2 ->	Devuelve "Deleted item with id: 2"
