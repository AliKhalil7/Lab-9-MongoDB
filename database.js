const mongoose = require('mongoose');

const uri ='mongodb://alimigcse_db_user:oqoRkLqUcdUCwFVY@ac-qbsbjld-shard-00-00.u9cu62l.mongodb.net:27017,ac-qbsbjld-shard-00-01.u9cu62l.mongodb.net:27017,ac-qbsbjld-shard-00-02.u9cu62l.mongodb.net:27017/?ssl=true&replicaSet=atlas-mbg4n5-shard-0&authSource=admin'

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Database connected successfully');
    } catch (error) {
        console.log( error);
    }   
};


module.exports = databaseConnect;



