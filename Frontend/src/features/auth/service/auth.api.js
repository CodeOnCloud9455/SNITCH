import axios from "axios";

const authApiInstance = axios.create({
    baseURL: "http://localhost:8000/api/auth",
    withCredentials: true,
})
export async function register({ email, contact, password, fullname, }) {

    const res = await authApiInstance.post("/register", {
        email,
        contact,
        password,
        fullname,
    })
    return response.data;

} 