const express=require("express")
const path =require("path")

const app=express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

todoslist=[]

app.post("/signup",function(req,res){
     const username=req.body.username;
     const password=req.body.password;
     console.log("request received")
     todoslist.push({username,password})
     res.json({ success: true, message: "Signed up successfully" });
     
})

app.post("/signin",function(req,res){
     const username=req.body.username;
     const password=req.body.password;
     const check = todoslist.find(item=>item.username ===username)
     if(check){
        res.json({success: true ,message:"Successfully signed in"})
     }
     else{
         res.json({success: false ,message:"You have to Signup First"})
     }
})

app.listen(3000,()=>{console.log("Server is running on port 3000")})
