const error=require("console");
const mysql=require("mysql");
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"college"
});
db.connect((error)=>{
    if (error) {
        console.log(" server database not connected");
    }else{
        console.log("server database connected");
    }
});
module.exports=db;


