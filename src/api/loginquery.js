import axiosInstance from "../axiosInstance";

const LOGIN_URL = "/sc/emp"

const loginDto = (values) =>({
    email: values.emailId,
    password: values.password,
});


const loginSubmit = async(formValues) =>{
    const response = await axiosInstance.post(`${LOGIN_URL}/login`, loginDto(formValues));
    return response.data;
}

export  {loginSubmit};