"use client"
import { userdetailcontext } from '@/context/userdetailcontext';
import { useUser } from '@clerk/nextjs';
import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Provider({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const [userdetail, setuserdetail] = useState<any>();
    const { user, isSignedIn, isLoaded } = useUser();

    useEffect(()=>{
        if (isLoaded && isSignedIn && user) {
            CreateNewUser();
        }
    },[isLoaded, isSignedIn, user])
    const CreateNewUser = async () => {
        const result = await axios.post('/api/users', {});

        console.log("result",result);
        setuserdetail(result.data?.user);


    }

    return (
        <userdetailcontext.Provider value={{userdetail,setuserdetail }}>
        <div>{children}</div>
        </userdetailcontext.Provider>
        
    )
}

export default Provider