const mongoose = require('mongoose');

const UserModel = new mongoose.Schema({
  firstName: {
    type: String,
    default: ""
  },
  lastName: {
    type: String,
    default: ""
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    default: ""
  },
  image:{
        type:String,
        default:''
    },
  token: {
    type: String,
    default: '',
  },
}, { timestamps: true });

module.exports = mongoose.model('users', UserModel);
