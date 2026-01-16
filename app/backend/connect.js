import mongoose from 'mongoose'


export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://rawalpindipnylecture_db_user:hello123@cluster0.jdhauta.mongodb.net/?appName=Cluster0')
    console.log(`Database connected on host:${mongoose.connection.host}`)
}