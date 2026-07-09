// // import express from 'express';
// // import morgan from 'morgan';
// // import {config} from 'dotenv';
// // import cors from 'cors';
// // // import users from './src/utils/dummy-users.js';

// // config({path: './.env'});

// // // variables
// // const port = process.env.PORT;
// // const server = express();

// // let users = [];

// // // Middleware
// // server.use(express.json());
// // server.use(morgan('dev'));
// // server.use(cors());

// // // Greeting route Api....
// // server.get ('/api/greet', (req, res) => {
// //     return res.status(200).send({
// //         status: 'true',
// //         message: 'Hello, welcome to my first API!' 
// //     });
// // });

// // // Fetch All Users api Route...!

// // server.get('/api/users/fetch-all', (req, res) => {
// //     if (users.length === 0) {
// //         return res.status(404).send({
// //             status: 'false',
// //             message: 'No users found'
// //         });
// //     }
// //     return res.status(200).send({
// //         status: 'true',
// //         data: users
// //     });
// // });




// // // creTE A Save data / user...!

// // server.post("/api/save/user", (req, res) => {
// //     const { userName } = req.body;
// //     console.log(`Body: ${userName}`);

// //     try {
// //         // 400
// //         if (!userName) {
// //             return res?.status(400).send({
// //                 status: false,
// //                 message: "User name is required!"
// //             });
// //         }

// //         // 200
// //         const usersClone = [...users];
// //         usersClone.push({
// //             id: new Date().getTime() + 100,
// //             userName: userName
// //         });
// //         users = usersClone;

// //         return res?.status(200).send({
// //             status: true,
// //             message: "User saved successfully"
// //         });
// //     }

// //     catch (error) {
// //         console.log(`Something went wrong while saving user: ${error}`);
// //     }
// // });



// // // fetch all users api route,,,

// // server.get('/api/users/fetch-all', (req, res) => {
// //     if (users.length === 0) {
// //         return res.status(404).send({
// //             status: 'false',
// //             message: 'No users found'
// //         });
// //     }
// //     return res.status(200).send({
// //         status: 'true',
// //         data: users
// //     });
// // });

// // // servers,,,


// // server.listen(port, () => {
// //     console.log(`server is running on port http://localhost:${port}`);
// // });

// // Importing libs...!
// import express from "express";
// import morgan from "morgan";
// import cors from "cors";
// import { config } from "dotenv";
// // import users from "./src/utils/dummy-users.js";
// import mongoose from "mongoose";

// config({ path: "./.env" });

// //  NOte: Database connection....

// mongoose        
//     .connect(process.env.MONGO_DB_URL, {
//         dbName: "Smit_db"
//     })
    
//     .then(connected => {
//         console.log("Connected to MongoDB");        
//     })
//     .catch((error) => {
//         console.log(`Error connecting to MongoDB: ${error}`);
//     });

//     // User Scema..........
//     // working with db
//     const userSchema = new mongoose.Schema(
//         {
//             userName: String,
//             email: {
//                 TYPE: String,
//                 required: true,
//                 unique: true
//             },
//             password: String,

//         },
            
//             {
//                 Collection: "Users_list",
//                 timestamps: true
//             }
//         );
        
        
//         // User Model.........
//         const UserModel = mongoose.model("Users_list", userSchema);
        
        
        
//         const app = express();
// // Api routes to save data in database...!/Saving user in database...!

// app.post("/api/user/add", async (req, res) => {
//   const { namefield, emailfield, passwordfield } = req.body;
//   console.log(`User Name: ${namefield}`);


//   //   400...

//   try {
//     if (!namefield || !emailfield || !passwordfield) {
//       return res.status(400).send({
//         status: false,
//         message: "All fields are required!",
//       });
//     }

//     // 200...

//     const newUser = {
//         userName: namefield,
//         email: emailfield,
//         password: passwordfield
//     };


//     const userData = new UserModel(newUser);
//     const savedUser =await userData.save();

//  if (savedUser) {
//     return res.status(200).send({
//         status: true,
//         message: "user saved successfully"
//     });

//   }
// }

// catch (error) {
//     console.log(`Something went wrong while saving user: ${error}`);    
//     return res.status(500).send({
//         status: false,
//         message: "Something went wrong while saving user"
//     });
// }   


// });
 






// // Variables
// const port = process.env.PORT;
// const dbUrl = process.env.MONGO_DB_URL;

// let users = [];

// // Middlewares...!
// app.use(express.json());
// app.use(morgan('dev'));
// app.use(cors());

// // Greeting route api...!
// app.get('/api/greet', (req, res) => {
//     return res.status(200).send({
//         status: true,
//         message: "Welcome to Node JS 1st API"
//     });
// });

// // Fetch all users api route...!
// app.get('/api/users/fetch-all', (req, res) => {
//     if (users.length == 0) {
//         return res.status(400).send({
//             status: false,
//             message: "No user found"
//         });
//     };

//     return res.status(200).send({
//         status: true,
//         message: "Users list",
//         data: users
//     });
// });

// // Create a save data / user...!
// app.post("/api/save/user", (req, res) => {
//     const { userName } = req.body;
//     console.log(`Body: ${userName}`);

//     try {
//         // 400
//         if (!userName) {
//             return res?.status(400).send({
//                 status: false,
//                 message: "User name is required!"
//             });
//         }

//         // 200
//         const usersClone = [...users];
//         usersClone.push({
//             id: new Date().getTime() + 100,
//             userName: userName
//         });
//         users = usersClone;

//         return res?.status(200).send({
//             status: true,
//             message: "User saved successfully"
//         });
//     }

//     catch (error) {
//         console.log(`Something went wrong while saving user: ${error}`);
//     }
// }); 
// //  Api to delete User .....

// app.delete('/api/user/:user/userId', (req, res) => {
//     console.log(`Params: ${req.params.id}`);

//     try {
//         const uId = req.params.userid;
//         const usersClone = [...users];
//         const targetIndex = usersClone.findIndex((item)=>{
//             return  item.id == uId
//      } );
//         if (targetIndex == -1) {
//             return res.status(404).send({
//                 status: false,
//                 message: "User not found"
//             });
//         }

//         usersClone.splice(targetIndex, 1);
//         users = usersClone;

//         return res?.status(200).send({
//             status: true,
//             message: "User deleted successfully"
//         });
//     } catch (error) {
//         console.log(`Something went wrong while deleting user: ${error}`);

//         return res?.status(500).send({
//             status: false,
//             message: "Something went wrong while deleting user"
//         }); 
//     }
// });

// // Api to update user...!

// app.put('/api/update/user/id', (req, res) => {
//     console.log(`Params: ${req.params.id}`);
//     console.log(`Body: ${req.body.userName}`);

//     try {
//         const uId = req.params.id;
//         const { userName } = req.body;
//         const usersClone = [...users];
//         const targetIndex = usersClone.findIndex((item)=>{
//             return  item.id == uId
//      } );
//         if (targetIndex == -1) {
//             return res.status(404).send({
//                 status: false,
//                 message: "User not found"
//             });
//         }

//         usersClone[targetIndex].userName = userName;
//         users = usersClone;

//         return res?.status(200).send({
//             status: true,
//             message: "User updated successfully"
//         });
//     } catch (error) {
//         console.log(`Something went wrong while updating user: ${error}`);

//         return res?.status(500).send({
//             status: false,
//             message: "Something went wrong while updating user"
//         }); 
//     }
// });

// // Server running...!
// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });

// Importing libs...!

import { config } from "dotenv";
config({ path: "./.env" });

import express from "express";
import morgan from "morgan";
import cors from "cors";
import mongoose from "mongoose";
import * as dns from "dns";

dns.setDefaultResultOrder("ipv4first");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Note: Database connection...!
mongoose
    .connect(
        process.env.MONGO_DB_URL,
        { dbName: "Smit_db" }
    )
    .then((res) => {
        console.log('Mongo DB connected successfully!');
    })
    .catch((err) => {
        console.log('Something went wrong while connecting DB: ', err);
    });

// Variables
const port = process.env.PORT;
const app = express();

let users = [];

// Middlewares...!
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

// Greeting route api...!
app.get('/api/greet', (req, res) => {
    return res.status(200).send({
        status: true,
        message: "Welcome to Node JS 1st API"
    });
});

// Fetch all users api route...!
app.get('/api/users/fetch-all', (req, res) => {
    if (users.length == 0) {
        return res.status(400).send({
            status: false,
            message: "No user found"
        });
    };

    return res.status(200).send({
        status: true,
        message: "Users list",
        data: users
    });
});

// Create a save data / user...!
app.post("/api/save/user", (req, res) => {
    const { userName } = req.body;
    console.log(`Body: ${userName}`);

    try {
        // 400
        if (!userName) {
            return res?.status(400).send({
                status: false,
                message: "User name is required!"
            });
        }

        // 200
        const usersClone = [...users];
        usersClone.push({
            id: new Date().getTime() + 100,
            userName: userName
        });
        users = usersClone;

        return res?.status(200).send({
            status: true,
            message: "User saved successfully"
        });
    }

    catch (error) {
        console.log(`Something went wrong while saving user: ${error}`);
    }
});

// Api to delete user...!
app.delete('/api/user/:userId', (req, res) => {
    console.log('Params: ', req.params.userId);

    try {
        const uid = req.params.userId;
        const usersClone = [...users];
        const targetIndex = usersClone.findIndex((item) => {
            return item.id == uid
        });
        console.log('Target Index: ', targetIndex);

        if (targetIndex == -1) {
            return res.status(400).send({
                status: false,
                message: "Invalid uid"
            });
        }

        usersClone.splice(targetIndex, 1);
        users = usersClone;

        return res?.status(200).send({
            status: true,
            message: "User deleted"
        });
    }

    catch (error) {
        console.log('Erver Err: ', error);

        return res.status(500).send({
            status: false,
            message: "Internal server error"
        });
    }
});

// Api to update user...!
app.put('/api/user/update', (req, res) => {
    const { key, newVal } = req.body;
    console.log('Body: ', req.body);

    try {
        const usersClone = [...users];
        let targetUser = usersClone[key];
        targetUser.userName = newVal;
        usersClone.splice(key, 1, targetUser);
        users = usersClone;

        return res.status(200).send({
            status: true,
            message: "User updated successfully!"
        });
    }

    catch (error) {
        console.log('Something went wrong while updating user: ', error);
        return res.status(500).send({
            status: false,
            message: "Internal server error"
        });
    }
});

// Working with DB...!

const userSchema = new mongoose.Schema({
    userName : String,
    email : {
        type : String,
        required : true
    },
    password : String,
},
{
    collection : "users_list",
    timestamps : true
}
);

const userModel = mongoose.model('user' , userSchema);

//Saving user data in DB

app.post("/user/add", async (req, res) => {
    const { nameField, emailField, passwordField } = req.body;

    try {
        // validation
        if (!nameField || !emailField || !passwordField) {
            return res.status(400).send({
                status: false,
                message: "All Fields Are Required!"
            });
        }

        const newUser = {
            userName: nameField,
            email: emailField,
            password: passwordField
        };

        const userData = new userModel(newUser);
        const saveUser = await userData.save();

        return res.status(200).send({
            status: true,
            message: "User Saved Successfully!",
            data: saveUser
        });

    } catch (error) {
        console.log(`Err while adding user to collection: ${error}`);

        return res.status(500).send({
            status: false,
            message: "Internal Server Error!"


        });


    
    }
});

// fetch all users from DB...!

app.get('/api/users/fetch/all', async (req, res) => {
    try {
        const usersCount = await userModel.countDocuments();
        console.log(`Total users count: ${usersCount}`);

        if (usersCount == 0) {
            return res.status(400).send({
                status: false,
                message: "No users found!",
                
            });
        }

        const users = await userModel.find({});
        return res.status(200).send({
            status: true,
            message: "Users fetched successfully!",
            data: users
        });
    } catch (error) {
        console.log(`Err while fetching users: ${error}`);

        return res.status(500).send({
            status: false,
            message: "Internal Server Error!"
        });


        


        
    }





});

// delete user from DB...!

    app.delete('/api/user/delete/:id', async (req, res) => {

        try {
        const {uId} = req.params;
        console.log("uId", uId)

        
        
        

        const verifiedUid = mongoose.Types.ObjectId.isValid(uId);
        if(!verifiedUid){
            return res.status(400).send({
                status : false,
                message: "invalid User"
            });
        }
    

        const delUser = await userModel.findByIdAndDelete(uid);
        if(delUser) {
            return res.status (200).send({
                status:true,
                message:"user Deleted"
            })
        }

    }

    catch(error){
        console.log('something went wrong while deleting user', error);
        return res.status(500).send({
            status: false,
            message: 'internal server error'
        });
        
    }

    });

// saving fetch only one user from db ......

app.get ('/api/users/fetch/:uid', async (req, res)=>{


    try{
        const {uid} = req.params;
        const fetchUser = await userModel.findById(uid).select('-pass');
        return res.status(200).send({
            status:true,
            message:"user fetched",
            data:fetchUser
        });
    }

    catch(error){
        console.log('something went wrongwhile fatching user id:', error)
        return res.status(500).send({
            status: false,
            message:'internal server eror'
        });
    };
 });


//  saving update user data api.....

app.put("/api/user/update", async(req , res)=>{
    try{
        const {uid, updateName, updatePass}= req.body;
        console.log('updateed body:', req.body);

        const updateUSer = await userModel.findByIdAndUpdate(
            uid,
            {
                userName: updateName,
                pass: updatePass
            },
            {new: true}
        );

        if(updateUser){
            return res?.status(200).send({
                status:true,
                message:"user updated sucessfully"
            });
        }

        
    }

     catch(error){
        console.log('something went wrongwhile fatching user id:', error)
        return res.status(500).send({
            status: false,
            message:'internal server eror'
        });
    }
    
});





     




// Server running...!
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

