
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

const Signup = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const validationSchema = Yup.object({
        name: Yup.string()
            .min(3, "Name must be at least 3 characters")
            .required("Name is required"),
        email: Yup.string()
            .email("Invalid email")
            .required("Email is required")
            .matches(
                /^[a-z0-9._%+-]+@(gmail|hotmail|yahoo)+\.(com|net|org)$/,
                ".com/ .net/ .org can be used. e.g user@example.com"    ),
        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Password is required"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password"), null], "Passwords must match")
            .required("Confirm Password is required"),
    });
 const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
        validationSchema,
        onSubmit: async (values, { resetForm }) => {
            try {
                
                const response = await axios.post("http://localhost:3000/api/users/signup" , values);

                console.log("Success :", response.data);
                // eslint-disable-next-line no-undef
                dispatch(login(response.data.user));
                
                alert("User Created");
                navigate("/dashboard");
                resetForm();
            } catch (err) {
                alert(err.response.data.message || "Something went wrong");
            }
        },
    });
    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
            <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">
              <h1 className="text-3xl font-bold text-center text-[#1E3A8A] mb-8">
                    Create Account
                </h1>
                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    <div>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            {...formik.getFieldProps("name")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#F97316]"
                        />
                        {formik.touched.name && formik.errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {formik.errors.name}
                            </p>
                        )}
                    </div>
                    <div>
                        <input
                            type="email"
                            placeholder="Enter your Email with gmail/hotmail/yahoo Only"
                            {...formik.getFieldProps("email")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#F97316]"
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>
                    <div>
                     <input
                            type="password"
                            placeholder="Enter your Password"
                            {...formik.getFieldProps("password")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#F97316]"
                        />
                        {formik.touched.password && formik.errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {formik.errors.password}
                            </p>
                        )}
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Enter your Confirm Password"
                            {...formik.getFieldProps("confirmPassword")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#F97316]"
                        />
                        {formik.touched.confirmPassword &&
                            formik.errors.confirmPassword && (
                                <p className="text-red-500 text-sm mt-1">
                                    {formik.errors.confirmPassword}
                                </p>
                            )}
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-[#F97316] text-white py-3 rounded-lg font-semibold hover:opacity-90 duration-300"
                    >
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Signup;