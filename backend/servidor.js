// const express = require("express"); 
// const cors = require("cors"); //cors deixar o backend receber dados externas com de outras pastas
// const porta = 3000;

// const app = express();//| app recebe o express
// app.use(express.json());
// app.use (cors()); 


// app.get("/", (req, res)=>{    // req = requisição| res= resposta
//     res.status(200).json({"msg": "Hello"})
// });

// app.listen(porta, ()=>{    // porta = 3000
//     console.log(`servidor rodando no http://localhost:${porta}`)
// });



//app.use(cors()); 
//app.get("/");

// api = http//:localhost:3000/pratos
// Get = ESTRAIR, 1 ou todos          | 200 | 200, 404
// Post = ADICIONAR/CADASTRO na lista | 201
// Put = ALTERA um item               | 200, 204
// Delete = EXCLUIR/APAGA um item     | 204
// Patch


const express = require("express");
const cors = require("cors")
const PORTA = 3000;

const app = express();
app.use(express.json());
app.use(cors());

let Veiculos = [{
    id:1, 
    placa:"ABC-1234", 
    modelo:"Fusca Azul",
    pago: true,
    hora_entrada: new Date().toISOString()
},{
    id: 2,
    placa: "DEF-5678",
    modelo: "Uno com escada",
    pago: false,
    hora_entrada: new Date().toISOString()
}]


app.get("/", (req, res)=>{
   res.status(200).json({msg: "Hello"})
})

app.get("/lerveiculos", (req, res)=>{
    res.status(200).json(Veiculos)
})

app.get("/lerveiculos/:id",(req, res)=>{
    const id = req.params.id;
    console.log(id); // id = parametro

    const meuCarro = Veiculos.find(veiculo => veiculo.id === Number(id))
    res.status(200).json(meuCarro);

//    res.status(200).json({msg:"Meu carro"});
})

app.patch("/atualizarpagamento/:id",(req, res)=>{


    const veiculo = Veiculos.find(x =>{x.id === Number(req.params.id)})
})

app.listen(PORTA, ()=>{
    console.log(`Servidor Rodando http://localhost:3000`)
})