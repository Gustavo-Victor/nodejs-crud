import express from "express"; 
import dotenv from "dotenv"; 
import helmet from "helmet";
import cors from "cors"; 
import userRouter from "./routers/userRouter.js"; 
import { initialize } from "./infra/connection.js"; 

const app = express(); 
const port = process.env.PORT || 3000;
dotenv.config(); 

app.use(cors()); 
app.use(helmet());
app.use(express.urlencoded({extended: true})); 
app.use(express.json()); 
app.use("/api/users", userRouter);
//tables.init(db);

app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to the CRUD API" });
}); 

app.listen(port, (error) => {
    if(error) {
        console.log(error); 
        return ;
    }

    initialize();     
    console.log(`Server is running on port ${port}`);
}); 