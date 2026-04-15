const mongoose = require('mongoose');

const mongoURI = "mongodb://localhost:27017/iNotebook?readPreference=primary&appname=MongoDB%20Compass&ssl=false";

const connectToMongo = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Connection failed:", error.message);
    }
}

module.exports = connectToMongo;