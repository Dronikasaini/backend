const mongoose= require('mongoose');
mongoose.connect('mongodb+srv://brassyame305_db_user:yfb493ZC2wzZX0HQ@cluster0.xkrz1re.mongodb.net/form')
.then(()=> {
    console.log("connect hogya!!!!");
    
})
const userschema=new mongoose.Schema({
    // name:String,
    // gender:String,
    // address:String,
    // email:String,
    // phone:String,
    // question1:String,
    // question2:String,
    // question3:String,
    name:String,
    password:String,
    
})
module.exports=mongoose.model('new',userschema)