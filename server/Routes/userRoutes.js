import { createUser , getAll , getOne , updateUser , deleteUser , login , register , logout} from "../Controller/userController.js"
import express from "express"
import auth from "../Middleware/auth.js"

const route = express.Router();

route.post("/create",createUser);
route.get("/getall",getAll);
route.get("/getone/:id",getOne);
route.put("/update/:id",updateUser);
route.delete("/delete/:id",deleteUser);
route.post("/login",login);
route.post("/register",register);
route.post("/logout",logout);

export default route;