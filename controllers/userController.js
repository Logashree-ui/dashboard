import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";


const Prisma = new PrismaClient();

// Registar user 

export const registerUser = async (req,res) => {
     try {
        const { username, password } = req.body;

        const existing = await prisma.user.findUnique({ where : { username }});
        if(existing)
            return res.status(400).json({message : "user already taken"});

        const hashedPassword = await bcrypt.hash(password, 10);


        await prisma.user.create({
            data : {username, password : hashedPassword},
        });
        
        res.status(201).json({message : "user registered successfully"});
     } catch (error) {
        console.error(err);
        res.status(500).json({message : "internal server error"});
     }
};

// login user

export const loginUser = async (req,res) => {
    try {
        const { username, password } = req.body;

        const user = await prisma.user.findUnique({where : { username }});
        if(!user)
            return res.status(404).json({message : "user not found"});

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(401).json({message : "invalid credentials"});

        res.status(200).json({message : "login successfull"});
    } catch (error) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
};