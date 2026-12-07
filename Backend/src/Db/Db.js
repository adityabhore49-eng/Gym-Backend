const { default: mongoose } = require("mongoose")

const ConnectDb  = () =>{
    try {

        mongoose.connect("mongodb://localhost:27017/Gym")

        .then((res)=>{
            console.log("MongoDB Connected...!");
            
        })
        
        .catch((err)=>{

            console.log("connection problem..!");
            console.log(err);
            

        })
        
    } catch (error) {

        console.log("error")
        console.log("Internal server problem")
        
    }
}

module.exports = ConnectDb