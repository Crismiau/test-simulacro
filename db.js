import mysql from 'mysql2';

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Qwe.123*",
    database: "crud_clinic"
})

db.connect((error)=> {
    if(error) throw error;
    console.log("Database Conectada")
})


export default db;