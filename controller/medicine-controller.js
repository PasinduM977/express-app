const mysql = require('mysql2')

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'expressdb'
})

connection.connect()


const saveMedicine=(req,res)=>{

  connection.query('insert into medicine (name, description) values (?,?)',[req.body.name, req.body.age], (err, rows) => {
  if (err) throw err

  res.send(rows)
})


}

const getMedicineById=(req,res)=>{

  connection.query('select * from medicine where id=?',[req.params.id], (err, rows) => {
  if (err) throw err

  console.log(rows);
  
  res.send(rows)
})


    
}

const updateMedicine=(req,res)=>{
  connection.query('update medicine set name=? where id=?',[req.body.name,req.params.id], (err, rows) => {
  if (err) throw err

  res.send(rows)
})

    
}

const deleteMedicine=(req,res)=>{

  connection.query('delete from medicine where id=?',[req.params.id], (err, rows) => {
  if (err) throw err

  console.log(rows);
  
  res.send(rows)
})
  
    
}

const getAllMedicine=(req,res)=>{

  connection.query('select * from medicine',(err, rows) => {
  if (err) throw err
  
  res.send(rows)
}) 
  
    
}

const saveFile=(req,res)=>{
  console.log(req.file);
  

connection.query('update medicine set filename=? where id=3',[req.file.filename], (err, rows) => {
  if (err) throw err

  res.send(rows)
})

 
    
}

module.exports={

   saveMedicine,
    getMedicineById,
    updateMedicine,
    deleteMedicine,
    getAllMedicine,
    saveFile
}