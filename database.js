const mongoose = require('mongoose');

const uri =process.env.MONGO_URI;

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Database connected successfully');
    } catch (error) {
        console.log( error);
    }   
};


module.exports = databaseConnect;



