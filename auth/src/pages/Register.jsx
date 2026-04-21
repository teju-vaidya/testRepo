import { useState } from 'react';
import { toast,ToastContainer } from 'react-toastify';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import axios from "axios";




export function Register(){

    
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
      const [password,setPassword]=useState("")
        const [confirmPassword,setConfirmPassword]=useState("")
        const [loading,setLoading]=useState(false)
    
        const navigate = useNavigate()
    
       async function registerData(e){
           e.preventDefault()
           try {
              setLoading(true)
              const res=await axios.post("http://localhost:5000/api/v2/signup",{name,email,password,confirmPassword})
               toast.success(res.data.message)
           
            } catch (error) {
                toast.error(error?.response?.data?.message)
           }
           finally{
            setLoading(false)

            navigate('/')
           }       
        }
    return(
        <>
                   {loading ? <Spinner /> :
                   <div className="w-50 border border-2 border-dark p-4 mx-auto" >

                   
        <h1>Register User</h1>
         <Form onSubmit={registerData}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="name" placeholder="Enter Name" onChange={(e) => { setName(e.target.value) }} />

                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label> 
                        <Form.Control type="email" placeholder="Enter Email Address" onChange={(e) => { setEmail(e.target.value) }} />

                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>New Password</Form.Label>
                        <Form.Control type="password" placeholder="Enter Password" onChange={(e) => { setPassword(e.target.value) }} />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control type="password" placeholder="Enter Confirm Password" onChange={(e) => { setConfirmPassword(e.target.value) }} />
                    </Form.Group>

                    <Button variant="dark" type="submit" className='text-center'>
                        Signup
                    </Button>
                </Form>

                </div>
                }


                <ToastContainer />
        </>
    )
}