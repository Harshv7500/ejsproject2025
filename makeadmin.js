const User = require('./models/User');
const bcrypt = require('bcrypt');
async function makeAdmin(){
    try {
        let user = await User.findOne({email:"harshv7500@gmail.com"});
        if(user){
            console.log("user updated...");
        }else{
    
        let user = new User();
        user.firstName = "HARSH";
        user.lastName = "KUMAR";
        user.email = "harshv7500@gmail.com";
        let encryptedPassword = bcrypt.hashSync('750090', 10);
        user.password = encryptedPassword;
        user.userType = "Admin";
            await user.save();
            console.log("user saved  successfully...");
    
        }
    } catch (err) {
        console.error("Error creating admin user:", err);
        
    }
}
module.exports = makeAdmin;