import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChatEngine } from 'react-chat-engine';
import { auth } from "../firebase"
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { FiLogOut } from "react-icons/fi";

const Chats = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    const handleLogut = async () => {
        auth.signOut();
        navigate('/');
    }

    const getFile = async (url) => {
        const response = await fetch(url);
        const data = await response.blob();

        return new File([data], 'userPhoto.jpg', { type: 'image/jpeg' });
    }

    useEffect(() => {
        if (!user) {
            navigate('/');

            return;
        }

        axios.get('https://api.chatengine.io/users/me', {
            headers: {
                "project-id": process.env.REACT_APP_CHAT_ENGINE_ID,
                "user-name": user.email,
                "user-secret": user.uid,
            }
        }).then(() => {
            setLoading(false);

        }).catch(() => {
            let formData = new FormData();
            formData.append('email', user.email);
            formData.append('username', user.email);
            formData.append('secret', user.uid);

            getFile(user.photoURL).then((avatar) => {
                formData.append('avatar', avatar, avatar.name);

                axios.post('https://api.chatengine.io/users',
                    formData,
                    { headers: { 'private-key': process.env.REACT_APP_CHAT_ENGINE_KEY } }
                )
                    .then(() => setLoading(false))
                    .catch((error) => console.log(error))
            })
        })
    }, [user, navigate])

    if (!user || loading) return 'Loading....'
    console.log("user", user);
    return (
        <div className='chats-page'>
            <div className='nav-bar'>
                <div className='logo-tab'>
                    Talk Hub
                </div>
                <div className='nav-right'>
                    <img src={user._delegate.photoURL} alt="profile" className='user-profile' />
                    <span>{user._delegate.displayName}</span>
                    <div className='logout-tab' onClick={handleLogut}>
                        <FiLogOut />
                    </div>
                </div>
            </div>
            <ChatEngine
                height='calc(100vh - 66px)'
                projectID={process.env.REACT_APP_CHAT_ENGINE_ID}
                userName={user.email}
                userSecret={user.uid}
                onNewMessage={() => new Audio('https://chat-engine-assets.s3.amazonaws.com/click.mp3').play()}
            />
        </div >
    )
}

export default Chats;