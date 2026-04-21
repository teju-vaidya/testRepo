import mysql from 'mysql2'



const db = mysql.createConnection({
    user:'root',
    host:'localhost',
    password:'',
    database:'authentication'
 })

db.connect(function(err,result){
   if(err) throw (err);

  
   console.log(`Database is connected successffully!`)
})


export default db