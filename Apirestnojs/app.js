var express = require('express');
var mysql = require('mysql');
var cors = require('cors')

var app = express();

app.use(cors()) 
app.use(express.json());

var conexion = mysql.createConnection({

    host: 'localhost',
    user: 'root',
    password: '',
    database: 'articulosdb'  

});

conexion.connect(function(error){ 
    if(error){
        throw error;
    }else{
        console.log("¡Conexion exitosa a la base de datos!");
    }
})  


app.get("/", function(req, res){
    res.send("Ruta INICIO");
});

/* Esta linea sirve para buscar articulos en la base 
de datos, y mostrarlo */  

app.get('/api/articulos', (req,res)=>{
    conexion.query('SELECT * FROM articulos', (error, filas)=>{
        if(error){
            throw error;
        }else{
            res.send(filas);
        }
    })
});

//Esta linea sirve para buscar un articulo por su id y mostrarlo 

app.get('/api/articulos/:id', (req,res)=>{
    conexion.query('SELECT * FROM articulos WHERE id = ?', [req.params.id], (error, fila)=>{
        if(error){
            throw error;
        }else{
            res.send(fila);
            //res.send(fila[0].descripcion);
        }
    })
});

//Agregar  articulo a la base de datos, con el metodo POST, y se envia un objeto JSON con los datos del articulo a agregar.
app.post('/api/articulos', (req, res)=>{
    let data = {descripcion:req.body.descripcion, precio:req.body.precio, stock:req.body.stock};
    let sql = "INSERT INTO articulos SET ?";
    conexion.query(sql, data, function(error, results){
            if(error) {
                throw error;
            }else{
            res.send(results);
        }        
    });
});


app.put('/api/articulos/:id', (req, res)=>{

    let id = req.params.id;
    let descripcion = req.body.descripcion;
    let precio = req.body.precio;
    let stock = req.body.stock;
    let sql = "UPDATE articulos SET descripcion = ?, precio = ?, stock = ? WHERE id = ?";
    conexion.query(sql, [descripcion, precio, stock, id], function(error, results){ 
        if(error) {
            throw error;
        }else{
            res.send(results);
        } 
    });
});

app.delete('/api/articulos/:id', (req, res)=>{
    conexion.query(
        'DELETE FROM articulos WHERE id = ?',
        [req.params.id],
        function(error, resultado){
            if(error){
                throw error;
            }else{
                res.send(resultado);
            }
        }
    ); 
});


const puerto = process.env.PUERTO || 3000;

app.listen(puerto, function(){
    console.log("Servidor OK en puerto:" +puerto);
});


