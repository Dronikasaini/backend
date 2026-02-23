const express = require('express');
const app = express();
const userschema = require("./Module/Modle")
const mongoose =require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cors = require("cors");
app.use(cors({
  origin: "http://localhost:5173"
}));


app.use(express.json());

app.use(express.urlencoded({extended:true}));
app.use(express.json());


app.get('/get', (req, res) => {
  console.log('GET route hit');
  res.send('Route bilkul theek chal raha hai ✅');
});
app.get('/getalluser',async(req,res)=>{
    const user = await userschema.find();
    console.log(user); 
    res.send(user)
}
)

// register user
app.post('/post',async (req,res)=>{
    const {name,password}=req.body;
    const hashedpassword = await bcrypt.hash(password, 10)
    console.log('hased pass : ', hashedpassword)

    console.log( name,password);
    const info = await userschema.create({
       
        name,
        password:hashedpassword
        

    });
      await info.save();
        res.status(200).json({message:'user  saved successfuly', info})

    console.log(info,"is here");
}); 

//signin user

app.post('/signin',async (req,res)=>{
    const {name,password}=req.body;
     console.log( name,password);
    const info = await userschema.findOne({name:name});
    console.log(info);
     if (!info) {
        return res.send('User is not found')
    }



    bcrypt.compare(password, info.password).then(function (result) {
        if (result == true) {
            var token =  jwt.sign(
                { token: info.name }, 'shhhhh'
            )
            console.log('token : ', token)
            // res.status(200).json({ message: 'login successfully', success: true , token})
            res.status(200).json({ message: 'login successfully', success: true , token, user: info})
        } else {
            res.status(500).json({ message: 'getting error whle login,', success: false })
        }
    })


}); 
app.get('/find/:id', async (req, res) => {
    try {

        const { id } = req.params;

        const find_user = await userschema.findOne({
            _id: new mongoose.Types.ObjectId(id)
        });

        if (!find_user) {
            console.log("User not found");
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(find_user);

    } catch (err) {
      console.log(err);
        res.status(500).json({
            message: err.message   // ⭐ debugging ke liye important
        });
    }
});

app.delete('/delete/:id', async (req, res) => {
    const { id } = req.params;
    const data = await userschema.findByIdAndDelete({ _id:id })
    console.log('true');
    res.status(200).json({ message: 'user deleted successfully', success: true })
})
app.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {name,password } = req.body;

    const updatedata = await userschema.findByIdAndUpdate(
      id,
      {
        name,
        password
      },
      { new: true }
    );

    res.status(200).json({
      message: "User updated successfully",
      data: updatedata
    });

  } catch (error) {
    res.status(500).json({ message: "Update error" });
  }
});
  

app.listen(8000, () => {
  console.log('Server running on port 8000');
});
