const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'database',
  port:Number(process.env.DB_PORT || 3306),
  ssl:false,
  insecureAuth:true
});



exports.findUserByEmail = async (email)=>{
  const QUERY = 'SELECT * FROM user WHERE email=?'  
  try {
    const [rows] = await pool.execute(QUERY,[email])
    return rows[0];
  } catch (error) {
    console.log("error finding user:",error)
    throw error
  }


}     


exports.findUserByID = async (id)=>{
  const QUERY = 'SELECT * FROM user WHERE id_user=?'  
  try {
    const [rows] = await pool.execute(QUERY,[id])
    return rows[0];
  } catch (error) {
    console.log("error finding user:",error)
    throw error
  }


}     

