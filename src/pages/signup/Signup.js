import React from 'react';
import "./signup.css";
import { Formik } from 'formik';
import * as Yup from "yup";
import axios from 'axios';
import { useNavigate } from 'react-router';
import { message as toast } from "antd";
import { BASE_URL } from '../../routes/BackendRoute';

const Signup = () => {
    const navigate = useNavigate();

    const initialValues = {
        email: "",
        password: "",
        full_name: "",
    };

    const signUpSchema = Yup.object().shape({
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
        // )
        ,
        full_name: Yup.string().trim().required("Please Enter full name")
    });

    const handleSignUp = async (values) => {
        axios({
            method: "POST",
            url: `${BASE_URL}users/auth/signup`,
            data: {
                email: values?.email,
                password: values?.password,
                full_name: values?.full_name,
            }
        }).then((res) => {
            if (res?.data?.success) {
                toast.success(res?.data?.data?.message);
                navigate("/login-now");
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
        <div class="page">
            <div class="content">
                <div class="auth-block variant-1">
                    <div class="logo-wrap">
                        <img
                            alt=""
                            src="https://api.creativethoughts.ai/builderProjectLogo/JIRA-1758875893458.svg"
                            class="logo"
                        />
                    </div>
                    <h2 class="title">Create Account</h2>
                    <Formik
                        initialValues={initialValues}
                        validationSchema={signUpSchema}
                        onSubmit={(values, actions) => {
                            handleSignUp(values);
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
                                    <label>Full Name</label>
                                    <input
                                        id="full_name"
                                        type="text"
                                        value={values?.full_name}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        placeholder="Enter full name"
                                    />
                                    <span className='mt-2' style={{ color: "red" }}>
                                        {errors["full_name"] && touched["full_name"] && errors["full_name"]}
                                    </span>
                                </div >
                                <div class="form-group">
                                    <label>Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={values?.email}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                    />
                                    <span className='mt-2' style={{ color: "red" }}>
                                        {errors["email"] && touched["email"] && errors["email"]}
                                    </span>
                                </div>
                                <div class="form-group">
                                    <label> Password</label>
                                    <input
                                        id="password"
                                        type="password"
                                        value={values?.password}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        placeholder="Create a password"
                                    />
                                    <span className='mt-2' style={{ color: "red" }}>
                                        {errors["password"] && touched["password"] && errors["password"]}
                                    </span>
                                </div>
                                <button type="button" class="btn-primary" onClick={handleSubmit}> Sign Up </button>
                            </form>
                        )}
                    </Formik>
                    <p class="links"> Already have an account? <a onClick={() => navigate("/login")}>Login</a> </p>
                </div>
            </div>
        </div>
    )
};

export default Signup;