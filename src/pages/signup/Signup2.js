import React from 'react';

const Signup2 = () => {
    return (
        <div className="page">
            <div className="content">
                <div className="auth-container ds-auth">
                    <div className="auth-card">
                        <div className="auth-left">
                            <img src="https://api.creativethoughts.ai/builderProjectLogo/Amazon-1755843243024.svg" className="auth-logo" />
                            <h2 className="auth-title">Create Account</h2>
                            <p className="auth-sub">Join us today — it only takes a minute!</p>
                            <form className="auth-form">
                                <input type="text" placeholder="Full Name" />
                                <input type="email" placeholder="Email" />
                                <input type="password" placeholder="Create Password" />
                                <button className="auth-btn-primary" data-sub-feature="login_now">Sign Up</button>
                            </form>
                            <p className="auth-switch">
                                Already have an account?
                                <a data-sub-feature="login_now">Login</a>
                            </p>
                        </div>
                        <div className="auth-right">
                            <h1>Welcome Aboard!</h1>
                            <p>Create your account and start your journey with us.</p>
                            <button className="auth-btn-ghost" data-sub-feature="login_now">Sign In</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Signup2;