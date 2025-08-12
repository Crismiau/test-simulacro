const fs = require('fs');
const csv = require('csv-parser') 
const db = require('./db');
const { error } = require('console');

// fs.createReadStream('./csv/medicos.csv')
// .pipe(csv())
// .on('data', (row) => {

//     db.query('INSERT INTO medicos (nombre_medico) VALUES (?)', [row.nombre_medico], (error, result) => {
//         if(error) throw error;
//         console.log("Datos insertados correctamente")
//     })
// })  
// .on(error, (error) => {
//     if(error) throw error;
//     console.log("medicos!")
// })

// fs.createReadStream('./csv/pacientes.csv')
// .pipe(csv())
// .on('data', (row) => {
//     db.query('INSERT INTO pacientes (nombre_paciente, correo) VALUES (?,?)', [row.nombre_paciente, row.correo], (error, result) => {
//         if(error) throw error;
//         console.log("Pacientes ingresados correctamente")
//     })
// })

// .on(error, (error) => {
//     if(error) throw error;
//     console.log("pacientes!")
// })

// fs.createReadStream('./csv/especialidad.csv')
// .pipe(csv())
// .on('data', (row)=> {
    
//     const values = [
//         row.id_especialidad,
//         row.especialidad
//     ]

//     const sql = 'INSERT INTO especialidades (id_especialidad, especialidad) VALUES (?,?)'

//     db.query(sql, values, (error, result) => {
//         if(error){
//             console.log("Ocurrio un error", error)
//             return
//         } 
//             console.log('especialidades ingresadas correctamente')
        
//     }) 
// })


// fs.createReadStream('./csv/medico_especialidad.csv')
// .pipe(csv())
// .on('data', (row) => {
//     const values = [
//         row.id_medico,
//         row.id_especialidad
//     ]
//     const sql = 'INSERT INTO medico_especialidad (id_medico, id_especialidad) VALUES (?,?)'

//     db.query(sql, values, (error, result) => {
//         if(error){
//             console.log("ocurrio un error", error)  
//             return
//         } 
//             console.log('medico_especialidad ingresado correctamente')
//     })
// })

// fs.createReadStream('./csv/citas.csv')
//     .pipe(csv())
//     .on('data', (row) => {
//         // Este array está perfecto.
//         const values = [
//             row.id_paciente,
//             row.id_medico_especialidad,
//             row.fecha_cita,
//             row.hora_cita,
//             row.motivo,
//             row.descripcion,
//             row.ubicacion,
//             row.metodo_pago,
//             row.estado_cita
//         ];

//         const sql = 'INSERT INTO citas (id_paciente, id_medico_especialidad, fecha_cita, hora_cita, motivo, descripcion, ubicacion, metodo_pago, estado_cita) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';

//         // La forma correcta de llamar a db.query:
//         // db.query(sql, valores, callback)
//         db.query(sql, values, (error, result) => {
//             if (error) {
//                 // Es mejor imprimir el error para saber qué fila falló
//                 console.error('Error al insertar la cita:', error);
//                 return; // Continuar con las siguientes filas
//             }
//             console.log('Cita ingresada correctamente.');
//         });
//     })
//     .on('end', () => {
//         console.log("¡Se procesaron todas las citas del CSV!");
//         // db.end(); // Descomenta si quieres cerrar la conexión al final
//     })
//     .on('error', (error) => {
//         console.error('Ocurrió un error al leer el stream del CSV:', error);
//     });