import { User } from "../modal/user-model";

export async function createUser(name: string, email: string, password: string){
    try{
        const user = await User.create({ name, email, password });
    return user;
    }
    catch(error){
        console.error(error);
        throw new Error("Failed to create user");
    }
}