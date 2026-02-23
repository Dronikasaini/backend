// const express = require('express');
// const app = express();
// const userschema = require("./Module/Modle")
// const mongoose =require('mongoose')



// app.use(express.json());

// app.use(express.urlencoded({extended:true}));
// app.use(express.json());


// app.get('/get', (req, res) => {
//   console.log('GET route hit');
//   res.send('Route bilkul theek chal raha hai ✅');
// });
// app.post('/post',async (req,res)=>{
//     const {name, gender,address,email,phone,question1,question2,question3}=req.body;
//     console.log( name, gender,address,email,phone,question1,question2,question3);
//     const info = await userschema.create({
       
//         name,
//         gender,
//         address,
//         email,
//         phone,
//         question1,
//         question2,
//         question3

//     });
//       await info.save();
//         res.status(200).json({message:'user  saved successfuly', info})

//     console.log(info);
// });


// app.listen(000, () => {
//   console.log('Server running on port 000');
// });
