import express from"express";
import sequelize from"./src/config/db.js";
import "dotenv/config";
const app=express();
const Port=process.env.port||5000;

sequelize.authenticate()
.then(()=>sequelize.sync())
.then(()=>{
    app.listen(Port,() => {
        console.log(`server is running on http://localhost:${Port}`);
            console.log("your database is running");
    })

    
   
})
 .catch(
        (err)=>{
            console.error("unable to connect to the database:',err");
            process.exit(1)
        })
