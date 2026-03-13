const app = require('./src/app')
const connectDB = require('./src/db/db')

connectDB()

//we imported the function from the src db module 

app.listen((3000),()=>{
    console.log("server runing on 3000")
})