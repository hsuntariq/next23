import { connectDB } from "../connect"
import { User } from "../models/userModel"
connectDB()
export const getData = async () => {
    let allData = await User.find( {} )
    return allData
}