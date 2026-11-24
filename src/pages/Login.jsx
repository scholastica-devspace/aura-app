import React from 'react'
import { Grid } from '@mui/material'
import { TextField } from '@mui/material'
import { Button } from '@mui/material'
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';

import Image from '../components/Image'
import Log from '../assets/login.png'
import Logo from '../assets/logo.png'

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'

import { BiError } from "react-icons/bi";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";

import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail } from "firebase/auth";
import { ToastContainer, toast } from 'react-toastify';
import { ThreeDots } from 'react-loader-spinner'
import { useDispatch } from 'react-redux';
import { activeuserinfo } from '../features/counter/activeuserSlice';

const Login = () => {
    const auth = getAuth();
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [showPassword, setShowPassword] = useState(true);
    const [loader, setLoader] = useState(false);

    const [popup, setPopUp] = useState(false);

    const [resetemail, setResetEmail] = useState('');
    const [reseterror, setResetError] = useState('');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

    const handleLogin = () => {

        if (!email) {
            setEmailError("Enter Your Email")

        } else if (!emailRegex.test(email)) {
            setEmailError("Enter Valid Email")
        }

        if (!password) {
            setPasswordError("Enter A Password")

        } else if (!passwordRegex.test(password)) {
            setPasswordError("Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.")
        }

        if (email && emailRegex.test(email) && password && passwordRegex.test(password)) {

            setLoader(true)

            signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {

                    //firebase to redux
                    dispatch(activeuserinfo(userCredential.user))
                    //firebase to local storage
                    localStorage.setItem("userinfo", JSON.stringify(userCredential.user))

                    if (userCredential.user.emailVerified) {

                        toast.success("Welcome back to Aura")

                        setTimeout(() => {
                            navigate('/dashboard/home')

                        }, 2000)
                        setLoader(false)

                    } else {
                        toast.error("Verify Your Email.")
                        setLoader(false)

                    }

                })

                .catch((error) => {
                    const errorCode = error.code;
                    setLoader(false)

                    if (errorCode.includes("auth/invalid-credential")) {
                        toast.error("Invalid email or password. Please try again.")

                    } else if (errorCode.includes("auth/too-many-requests")) {
                        toast.error("Too many attempts. Please try again later.")

                    }

                });

        }
    }

    const handleEmail = (e) => {
        setEmail(e.target.value)
        setEmailError('')
    }

    const handlePassword = (e) => {
        setPassword(e.target.value)
        setPasswordError('')
    }

    const handleGmail = () => {

        const provider = new GoogleAuthProvider();

        signInWithPopup(auth, provider)

            .then((result) => {

                toast.success("Welcome back to Aura")

                setTimeout(() => {
                    navigate('/dashboard/home')

                }, 2000)
                setLoader(false)

            }).catch((error) => {
                const errorCode = error.code;

            });
    }

    const handleResetEmail = (e) => {
        setResetEmail(e.target.value)

    }

    const handleSubmit = () => {

        if (!resetemail) {
            setResetError("Enter Your Email")

        } else if (!emailRegex.test(resetemail)) {
            setResetError("Enter Valid Email")
        }

        sendPasswordResetEmail(auth, resetemail)
            .then(() => {
                toast.success("Check Your Email")
                setPopUp(false)
            })
            .catch((error) => {
                const errorCode = error.code;

            });
    }




    return (
        <Grid container>

            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <Grid size={6}>

                <div className='h-full flex items-center justify-center'>
                    <div className='w-75'>

                        <Image className='mb-3' src={Logo} alt="AppLogo" />

                        <h1 className='font-poppins font-bold text-5xl text-heading leading-13 capitalize'>Welcome to AURA</h1>

                        <p className='font-inter font-normal text-sm text-body/50 mt-3 mb-8'>Log in to reconnect with everything that matters.</p>

                        <div className='flex flex-col'>

                            <Button onClick={handleGmail} className='font-poppins! text-sm! text-heading/70! border-heading/30! capitalize! py-4! rounded-lg!' variant="outlined"><FcGoogle className=' text-2xl! mr-3' />
                                Log in with Google</Button>

                            <TextField onChange={handleEmail} value={email} className='mt-5!' id="outlined-basic" label="Email Address" variant="outlined" />
                            {
                                emailError && <p className='flex items-center font-inter font-normal text-sm text-red-500 mt-1 gap-1'><BiError />{emailError}</p>
                            }

                            <TextField onChange={handlePassword} value={password} className='mt-5!' id="outlined-basic" label="Password" variant="outlined" type={showPassword ? "password" : "text"}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton onClick={() => setShowPassword(!showPassword)}
                                                    edge="end" >
                                                    {showPassword ? <LuEyeClosed /> : <LuEye />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                            {
                                passwordError && <p className='flex items-center font-inter font-normal text-sm text-red-500 mt-1 gap-1'><BiError />{passwordError}</p>
                            }

                            {

                                loader ?

                                    <div className='flex justify-center py-2'>
                                        <ThreeDots
                                            visible={true}
                                            height="60"
                                            width="60"
                                            color="#6D9D2C"
                                            radius="9"
                                            ariaLabel="three-dots-loading"
                                            wrapperStyle={{}}
                                            wrapperClass=""
                                        />
                                    </div>

                                    :

                                    <Button onClick={handleLogin} className='font-poppins! text-sm! bg-heading! py-4! rounded-full! mt-7! mb-2!' variant="contained">Login To Continue</Button>
                            }

                            <Button onClick={() => setPopUp(true)} className=' font-poppins! font-semibold! text-sm! text-olive! bg-transparent! border-none! shadow-none! rounded-full! py-3! mb-7!' variant="contained">Forgotten Password?</Button>

                            {
                                popup &&

                                <div className='w-full h-screen bg-white absolute top-0 left-0 z-10 flex justify-center items-center'>

                                    <div className='w-130'>

                                        <h1 className='font-poppins font-bold text-5xl text-heading leading-13 capitalize'>Reset Your Password</h1>

                                        <p className='font-inter font-normal text-sm text-body/50 mt-3 mb-5'>Enter your email address to continue.</p>

                                        <TextField onChange={handleResetEmail} value={resetemail} className='w-full mt-5!' id="outlined-basic" label="Email Address" variant="outlined" />

                                        {
                                            reseterror && <p className='flex items-center font-inter font-normal text-sm text-red-500 mt-1 gap-1'><BiError />{reseterror}</p>
                                        }

                                        <div className='flex flex-col'>
                                            <Button onClick={handleSubmit} className='font-poppins! text-sm! bg-heading! rounded-full! py-4! mt-7! mb-2!' variant="contained">Continue</Button>

                                            <Button onClick={() => setPopUp(false)} className=' font-poppins! font-semibold! text-sm! text-olive! bg-transparent! border-none! shadow-none! rounded-full! py-3! mb-7!' variant="contained">Cancel</Button>
                                        </div>

                                    </div>

                                </div>
                            }

                            <p className='font-inter font-normal text-sm text-body text-center'>Don’t have an account ?<span className='font-bold text-light ml-2'><Link to="/">Sign Up</Link></span></p>

                        </div>
                    </div>
                </div>

            </Grid>

            <Grid size={6}>
                <Image className='w-full h-screen object-cover rounded-l-5xl' src={Log} alt="Signup image" />
            </Grid>
        </Grid>
    )
}

export default Login