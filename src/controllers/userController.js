import userModel from "../models/userModel.js"; 
import argon2 from "argon2"; 

class UserControler {
    async readAll(req, res) {
        try {
            const result = await userModel.selectAll();
            const users = result[0];  

            if(users.length === 0) {
                res.status(404).json({message: "No users found"});
                return ;
            }
            res.status(200).json(users); 
        } catch (error) {
            console.log(error); 
        } 
    }

    async readOne(req, res) {
        const { id } = req.params; 
        try {
            const result = await userModel.selectById(id); 
            const user = result[0][0]; 

            if(!user) {
                res.status(404).json({message: "User not found"}); 
                return ;
            }
            res.status(200).json(user); 
        } catch (error) {
            console.log(error);
        }
    }

    async create(req, res) {
        let { firstname, lastname, email, password } = req.body; 
        if(!firstname || !lastname || !email || !password) {  
            res.status(403).json({message: "All fields are required"}); 
            return ;
        }
        firstname = firstname.trim();
        lastname = lastname.trim();
        email = email.trim();         
        const hashedPassword = await argon2.hash(password.trim()); 

        try {   
            const emailAlreadyExists = await userModel.selectByEmail(email); 
            if(emailAlreadyExists[0].length > 0) { 
                res.status(403).json({message: "Email already exists"}); 
                return ;
            }

            await userModel.insert({firstname, lastname, email, password: hashedPassword}); 
            res.status(201).json({message: `User ${email} created`}); 
            console.log(`User ${email} created`);
        } catch(error) {
            console.log(error); 
        }
    }

    async update(req, res) {
        const { id } = req.params; 
        let { firstname, lastname } = req.body; 
        
        if(!firstname || !lastname) { 
            res.status(403).json({message: "All fields are required"});
            return ;
        }

        try {
            const userExists = await userModel.selectById(id); 
            if(!userExists[0][0]) { 
                res.status(404).json({message: "User not found"}); 
                return ;
            }
            firstname = firstname.trim();
            lastname = lastname.trim();
            await userModel.update(id, {firstname, lastname}); 
            console.log(`User ${id} updated`); 
            res.status(200).json({message: `User ${id} updated`});
        } catch (error) {
            console.log(error); 
        } 
    }

    async updatePassword(req, res) {
        const { id } = req.params; 
        let { password, newPassword } = req.body; 

        if(!password || !newPassword) {
            res.status(403).json({message: "All fields are required"});
            return ;
        }

        try {
            const userExists = await userModel.selectPasswordById(id);
            const user = userExists[0][0];
            if(!user) { 
                res.status(404).json({message: "User not found"});
                return ;
            }
            password = password.trim();
            newPassword = newPassword.trim();
            const passwordMatch = await argon2.verify(user.password, password);
            //console.log(password, newPassword, user.password);
            //res.status(200).json(user); 
            if(!passwordMatch) {
                res.status(401).json({message: "Incorrect password"});
                return ;
            } 
            const newHashedPassword = await argon2.hash(newPassword); 
            await userModel.updatePassword(id, newHashedPassword);
            console.log(`User ${id} password updated`); 
            res.status(200).json({message: `User ${id} password updated`});
        } catch (error) {   
            console.log(error); 
        }
    }

    async delete(req, res) {
        const { id } = req.params; 
        const result = await userModel.selectById(id);
        const userExists = result[0][0]; 

        try {

            if(!userExists) {
                res.status(404).json({message: "User not found"}); 
                return ;
            }
            await userModel.delete(id); 
            console.log(`User ${id} deleted`); 
            res.status(200).json({message: `User ${id} deleted`});
        } catch (error) {
            console.log(error); 
        }
        
    }
}

export default new UserControler(); 