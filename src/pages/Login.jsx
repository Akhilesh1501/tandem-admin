import React, { useState } from "react";
import Logo from "../assets/images/tdm_icon.svg";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthProvider";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(true);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const {login}=useAuth();


    const handleSubmit = async (e) => {

        e.preventDefault();

        // Validate inputs
        let errors = {};
        if (!email) {
            errors.email = "Email is required";
        }
        if (!password) {
            errors.password = "Password is required";
        }

        setErrors(errors);

        try {
            setLoading(true);
            const {
                data: { user, session },
                error
            } = await login(email, password);
            // console.log(user);
            if (error) setErrors(error.message);
            // console.log(error);
            if (user && session) navigate("/dashboard");
        } catch (error) {
            setErrors("Email or Password Incorrect");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center sm:py-12">
            {loading && <Loading />}
            <div className="relative py-3 sm:max-w-xl sm:mx-auto">
                <div className="rounded-full drop-shadow-2xl shadow-2xl mx-auto w-fit">
                    <img src={Logo} width={150} height={150} className="mx-auto mb-8 rounded-full" alt="" />
                </div>
                <div className="relative px-4 py-10 bg-white mx-8 md:mx-0 drop-shadow-xl rounded-3xl sm:p-10">
                    <div className="max-w-md mx-auto">
                        <div className="w-[400px] text-center font-semibold text-3xl lg:text-4xl text-gray-800">
                            Admin Sign In
                        </div>
                        <form className="mt-10" onSubmit={handleSubmit}>
                            <div className="input-container flex flex-col">
                                <label htmlFor="email" className="label">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className={`input border outline-none px-2 py-1 rounded ${errors.email ? " border-red-500" : "border-gray-500"}`}
                                    placeholder=" "
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); errors.email = "" }}
                                />
                                {errors.email && (
                                    <span className="text-red-500 text-sm">{errors.email}</span>
                                )}
                            </div>
                            <div className="mt-6 input-container flex flex-col">
                                <label htmlFor="password" className="label">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    className={`input border outline-none px-2 py-1 rounded ${errors.password ? " border-red-500" : "border-gray-500"}`}
                                    placeholder=" "
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); errors.password = "" }}
                                />
                                {errors.password && (
                                    <span className="text-red-500 text-sm">
                                        {errors.password}
                                    </span>
                                )}
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div className="inline-flex items-center">
                                    <input
                                        type="checkbox"
                                        id="remember-me"
                                        className="form-checkbox h-5 w-5 text-gray-600"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <label
                                        htmlFor="remember-me"
                                        className="ml-2 block text-sm text-gray-800"
                                    >
                                        Remember me
                                    </label>
                                </div>
                                <div>
                                    <a
                                        href="#"
                                        className="text-sm font-medium text-gray-800 hover:text-indigo-500"
                                    >
                                        Forgot your password?
                                    </a>
                                </div>
                            </div>
                            <div className="mt-6">
                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 focus:outline-none focus:shadow-outline-purple"
                                >
                                    Sign in
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
