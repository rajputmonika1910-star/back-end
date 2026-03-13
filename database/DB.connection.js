const mongoose = require('mongoose');

async function dbconnect(){
    try{
        await mongoose.connect(`mongodb://localhost:27017`)
        console.log(`Connected to MongoDB`)
    }catch(error){
        console.error(`connection failed`);
    }
}

module.exports = dbconnect;
