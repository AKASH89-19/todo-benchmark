import {express} from "express";
const app = express();
app.post("/signup",function (req,res)
{
const users=[];
const {username,password} = req.body;
users.push({username,password});
res.json({
    message : "done" 
});
})
app.listen(3000)
