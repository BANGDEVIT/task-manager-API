import mongoose from 'mongoose';
import { generateRandomString } from '../helper/generate';

const userSchema = new mongoose.Schema({
  fullName: String,
  password: String,
  email: String,
  token:  {
    type : String,
    default : generateRandomString(20)
  },
  deleted: {
    type : Boolean,
    default: false
  },
  deletedAt : Date
},{
  timestamps : true, 
})

const User = mongoose.model("User",userSchema,"users");
 
export default User;