
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux'
import { login } from "../store/userSlice";
import usePasswordToggle from "../custom-hooks/usePasswordToggle";
import {FaEye , FaEyeSlash } from 'react-icons/fa'

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { inputType, visible, toggle } = usePasswordToggle();
    const validationSchema = Yup.object({
        email: Yup.string()
            .email("Invalid email")
            .required("Email is required")
            .matches(
                /^[a-z0-9._%+-]+@(gmail|hotmail|yahoo)+\.(com|net|org)$/,
                ".com/ .net/ .org can be used"
            ),
        password: Yup.string()
            .required("Password is required"),
    });

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },

        validationSchema,

        onSubmit: async (values, { resetForm }) => {
            try {
                const response = await axios.post(
                    "http://localhost:3000/api/users/login", values);

                console.log("Login Success:", response.data);

                dispatch(login(response.data.user))
              
                localStorage.setItem("token" , response.data.token)
                
                console.log("Token Saved");



                alert(`Login Successful ${response.data.user.name}`);

                navigate("/dashboard")
                resetForm();

            } catch (err) {
                alert(err.response?.data?.message || "Login Failed");
            }
        },
    });

    return (

        <div className="min-h-screen flex items-center justify-center bg-white px-4">

            <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">

                <h1 className="text-3xl font-bold text-center text-[#1E3A8A] mb-8">
                    Login Account
                </h1>

                <form onSubmit={formik.handleSubmit} className="space-y-5">


                    <div>
                        <input
                            type="email"
                            placeholder="Enter your Email"
                            {...formik.getFieldProps("email")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#F97316]"
                        />

                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>


                    <div className="relative"> 
                        <input
                            type={inputType}
                            placeholder="Enter your Password"
                            {...formik.getFieldProps("password")}
                            className="w-full border border-gray-300 rounded-lg px-4
                             py-3 outline-none focus:border-[#F97316]"
                             
                        />
                        <button
                         onClick={toggle}
                         type="button"
                          className="absolute right-2.5 top-3 ">
                          { visible ? <FaEyeSlash className="text-gray-500 text-xl"/> : <FaEye className="text-gray-500 text-xl"/>}
                        </button>
                        {formik.touched.password && formik.errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {formik.errors.password}
                            </p>
                        )}
                    </div>


                    <button
                        type="submit"
                        className="w-full bg-[#F97316] text-white py-3
                         rounded-lg font-semibold hover:opacity-90 duration-300"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
};

export default Login;