const express = require('express');
const port = 3000;
const app = express();
const pool = require('./db.js');
const cors = require('cors');
app.use(cors());
app.use(express.json());

app.get("/usuarios", async (req,res) =>{
  try{
    const query = {
      text: "SELECT * FROM users"
    }

    const resultado = await pool.query(query) 
    res.status(200).json(resultado.rows)
  }catch(error){
    res.status(500).json({
      mensaje: "Ocurrió un error al hacer fetch",
      error: error.message
    });

  }
});

app.post("/usuarios", async (req,res) =>{
  try{
    const {name, email} = req.body;
    const query = {
      text: "INSERT INTO users (name, email) VALUES ($1, $2)",
      values: [name, email]
    }

    const resultado = await pool.query(query)
    res.status(200).json(resultado.rows)
  }catch(error){
    res.status(500).json({
      mensaje: "Error al crear el usuario",
      error: error.message
    });
  }
});


app.put("/usuarios/:id", async (req,res) =>{
  try{
    const {id} = req.params;
    const {name, email} = req.body;

    const query = {
      text: "UPDATE users SET name = $1, email = $2 WHERE id = $3",
      values: [name, email, id]
    }


    const resultado = await pool.query(query);
    res.status(200).json(resultado.rows);
  }catch(error){
    res.status(500).json({
      mensaje: "Error al intentar publicar el usuario",
      error: error.message
    });
  }
});


app.delete("/usuarios/:id", async (req,res) =>{
  try{
    const {id} = req.params;
    const query = {
      text: "DELETE FROM users WHERE id = $1",
      values: [id]
    }
    const resultado = await pool.query(query)
    res.status(200).json({
      mensaje: "Usuario eliminado con éxito"
    })
  }catch(error){
    res.status(500).json({
      mensaje: "Ocurrió un error al eliminar el usuario",
      error: error.message
    });
  }
});


app.listen(port, () =>{
  console.log(`servidor iniciado en el puerto ${port}`)
});
