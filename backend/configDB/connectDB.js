const mongoose = require('mongoose');

const connectDB = async (MONGODB_URL) => {
    try {
        const DB_Options = {
            dbName: 'PDF_Uploader'
        }
        await mongoose.connect(MONGODB_URL, DB_Options);
        console.log('Connect successfully to MongoDB !!')
    } catch (error) {
        console.log('MongoDb Error :', error)
    }
}

module.exports = connectDB;