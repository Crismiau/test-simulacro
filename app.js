import express, { request, response } from 'express';
import db from './db.js'; // Importar la conexión

const app = express(); 

app.get('/pacientes', (request, response) => {
    
    db.query('SELECT * FROM pacientes', (error, result) => {
        if(error) throw error;
        response.json(result)
    })

    })




app.listen(3000, () => {
    console.log('Api corriendo en el puerto 3000');
});