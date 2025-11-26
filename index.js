// register api //
const express =require("express");
const db =require("./db.js");
const { error } = require("console");
const jwt=require('jsonwebtoken');
const app=express();

const jwt_sk="1234"
app.use(express.json());

app.post('/register',(req,res)=>{
    const {name,email,password}=req.body;
    if (!name|| !email|| !password) {
        return res.status(400).json({
            message:"please fill name ,email and password"
        })
    }else{
        const sql="insert into student2(name,email,password)values (?,?,?)";
        db.query(sql,[name,email,password],(error,result)=>{
            if (error) {
                console.log("error"+error);
            }else{
                res.status(201).json({
                    message:"registation succesfully...",
                    id:result.insertId,
                    student:{
                        name:name,
                        email:email,
                       password:password
                    }
                });
            }
        });
    }
});


// log in //

app.post('/login',(req,res)=>{
    const {name,email,password}=req.body;
    const sql="SELECT * FROM student2 WHERE name=? and email=? and password=?";
    db.query(sql,[name,email,password],(error,result)=>{
        if (error) {
           console.log("internol problem:"+error); 
        }else{
            const token =jwt.sign({name:name,email:email},
                jwt_sk,
                {expiresIn:"1d"}
            );
            res.status(201).json({
                message:"Login succesfully",
                student:result,
                token
            })
        }
    })
})
app.listen(3000,(error)=>{
    if (error) {
        console.log("server is not running ....");
    }else{
        console.log("server is running succesfully...");
    }
});