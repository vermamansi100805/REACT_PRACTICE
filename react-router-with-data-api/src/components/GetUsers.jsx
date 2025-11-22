import React, { Fragment } from 'react'
import { useLoaderData, useNavigation } from 'react-router-dom'
const GetUsers = () => {
    let data = useLoaderData();
    let state = useNavigation();
    console.log(state)
    console.log(data)
    if(state==='loading'){
        return <h1>Loading...</h1>;
    }else{
        return data?.map(user=>{
            return(
                <Fragment key={user.id}>
                    <li>
                        <img src={user.avatar_url} 
                            alt={user.login}
                            height={100}
                            width={100} />
                    </li>
                </Fragment>
            )
        });
    }
};

export default GetUsers