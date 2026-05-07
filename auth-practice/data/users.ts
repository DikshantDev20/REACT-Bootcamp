const users = [
    {
        email: "test@test.com",
        password: "test@123",
    },
    {
        email: "alice@example.com",
        password: "alicePass#1",
    },
    {
        email: "bob@example.com",
        password: "bobSecure!2",
    },
    {
        email: "charlie@example.com",
        password: "charliePwd$3",
    }
]

export const getUserByEmail = (email:string) =>{
    const found = users.find(user => user.email === email);
    return found;
}