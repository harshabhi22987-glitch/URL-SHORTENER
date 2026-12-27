const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')
const {connectToMongoDB} = require('./connect')
const {checkforauthentication,restrictTo} = require("./middleware/auth");
const urlRoute = require('./routes/url');
const userRoute = require('./routes/user')
const staticRouter = require('./routes/staticRouter')
const URL =  require('./models/url')
const app = express();
const PORT = 5000;
connectToMongoDB('mongodb://localhost:27017/short-url').then(()=>console.log("Mongo DB connected"))
// const{restrictToLoggedinUserOnly} = require('./middleware/auth')
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())
app.use(checkforauthentication)
app.set("view engine","ejs")
app.set('views',path.resolve("./views"))
app.use('/url',restrictTo(["Normal","ADMIN"]),urlRoute);
app.use('/',staticRouter)
app.use('/user',userRoute)
app.get('/:shortId',async(req,res)=>{
   const shortId = req.params.shortId;
   const entry = await URL.findOneAndUpdate({
     shortId
   },{$push: {
    visitHistory:{
        timestamps: Date.now()
    }
   }
});
if(!entry)
{
 return res.status(404).send("Short Url Not Found")
}
   res.redirect(entry.redirectURL)
});
app.listen(PORT,()=> console.log(`Server Started at PORT:${PORT}`))