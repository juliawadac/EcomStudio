import mysql from 'mysql2/promise';
const g=globalThis;
export const pool=g._pool??=mysql.createPool({host:process.env.DB_HOST,port:+(process.env.DB_PORT||3306),user:process.env.DB_USER,
 password:process.env.DB_PASSWORD,database:process.env.DB_NAME,decimalNumbers:true,waitForConnections:true,connectionLimit:10});
