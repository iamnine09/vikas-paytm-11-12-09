import React from 'react';
import "./login.css";
import { Formik } from 'formik';
import * as Yup from "yup";
import axios from 'axios';
import { useNavigate } from 'react-router';
import { message as toast } from "antd";
import { BASE_URL } from '../../routes/BackendRoute';
import { pipSetAccessToken } from '../../Layout/pip';

const Login = () => {
    const navigate = useNavigate();
    const loginSchema = Yup.object().shape({
        email: Yup.string()
            .trim()
            .email("Please enter a valid email")
            .required("Please enter email")
            .matches(
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
                "Please enter a valid email"
            ),
        password: Yup.string()
            .required("Please enter password")
        // .min(8, "Password cannot be less than 8 characters")
        // .matches(
        //     /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%&'*+-.,:;<=>?^_`{|}~])/,
        //     "Strong passwords require at least 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character."
        // ),
    });

    const initialValues = {
        email: "",
        password: "",
    };

    const handleLogin = async (values) => {
        axios({
            method: "POST",
            url: `${BASE_URL}users/auth/login`,
            data: {
                email: values?.email,
                password: values?.password
            }
        }).then((res) => {
            if (res?.data?.success) {
                pipSetAccessToken(res?.data?.data?.token);
                navigate('/')
                toast.success(res?.data?.data?.message);
            } else {
                toast.error(res?.data?.data?.message);
            };
        }).catch((err) => {
            if (err.response) {
                toast.error(err?.response?.data?.message);
            } else if (err.request) {
                toast.error("No response received from server");
            } else {
                toast.error("Error:", err.message);
            };
        });
    };

    return (
        <div class="page" >
            <div class="content">
                <div class="auth-block variant-1">
                    <div class="logo-wrap">
                        <img
                            alt=""
                            src="https://api.creativethoughts.ai/builderProjectLogo/JIRA-1758875893458.svg"
                            class="logo" />
                    </div>
                    <h2 class="title">Login with Email</h2>
                    <Formik
                        initialValues={initialValues}
                        validationSchema={loginSchema}
                        onSubmit={(values, actions) => {
                            handleLogin(values);
                        }}
                    >
                        {({
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            setFieldValue,
                        }) => (
                            <form class="form">
                                <div class="form-group">
                                    <label>Email</label>
                                    <input
                                        id="email"
                                        value={values?.email}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        type="email"
                                        placeholder="Enter your email"
                                    />
                                    <span style={{ color: "red" }}>
                                        {errors["email"] && touched["email"] && errors["email"]}
                                    </span>
                                </div>
                                <div class="form-group">
                                    <label>Password</label>
                                    <input
                                        id="password"
                                        value={values?.password}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        type="password"
                                        placeholder="Enter your password"
                                    />
                                    <span style={{ color: "red" }}>
                                        {errors["password"] && touched["password"] && errors["password"]}
                                    </span>
                                </div>
                                <button type="button" onClick={handleSubmit} class="btn-primary" data-action="login">
                                    Login
                                </button>
                            </form>
                        )}
                    </Formik>
                    <p class="links">
                        Prefer phone login? <a>Use Phone</a>
                    </p>
                    <p class="links">
                        New user? <a onClick={() => navigate("/sign-up")}>Create Account</a>
                    </p>
                </div>
            </div>
        </div >
    )
};

export default Login;