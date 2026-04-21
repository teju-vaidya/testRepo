import { useState } from 'react';
import { toast,ToastContainer } from 'react-toastify';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import axios from 'axios';


export function Login() {

    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [loading,setLoading]=useState(false)

    const navigate = useNavigate()

   async function LoginData(e){
       e.preventDefault()
       try {
          setLoading(true)
          const res=await axios.post("http://localhost:5000/api/v2/login",{email,password})
           toast.success("login successfully!")
           navigate('/dashboard')
        } catch (error) {
            toast.error(error?.response?.data?.message)
       }
       finally{
        setLoading(false)
       }       
    }

    return (

        <>
           {loading ? <Spinner /> :<div className="w-50 border border-2 border-dark p-4 mx-auto" >
                <h1 className='text-center'>Login User</h1>
                <Form onSubmit={LoginData}>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" onChange={(e)=>{setEmail(e.target.value)}} />

                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" onChange={(e)=>{setPassword(e.target.value)}} />
                    </Form.Group>

                    <Button variant="dark" type="submit" className='text-center'>
                        Login
                    </Button>
                </Form>


            </div>}
            
            <ToastContainer />
        </>
    )
}