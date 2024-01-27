import React from "react";
import { FcGoogle } from "react-icons/fc";
import { IoLogoFacebook } from "react-icons/io5";
import firebase from 'firebase/compat/app';

import { auth } from "../firebase"

const Login = () => {
    return (
        <div id="login-page">
            <div id="login-card">
                <h2>Welcome to TalkHub</h2>
                <div className="button-container">
                    <div
                        className="login-button google"
                        onClick={() => auth.signInWithRedirect(new firebase.auth.GoogleAuthProvider())}
                    >
                        <span><FcGoogle /> Sign in with Google</span>
                    </div>
                    <br /> <br />
                    <div
                        className="login-button facebook"
                        onClick={() => auth.signInWithRedirect(new firebase.auth.FacebookAuthProvider())}
                    >
                        <span><IoLogoFacebook /> Sign in with Facebook</span>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default Login