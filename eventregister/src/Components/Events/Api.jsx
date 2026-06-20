import React from 'react'
import { useState, useEffect } from 'react'
import axios from "axios";
import './api.css';
import { FaUserCircle } from "react-icons/fa";


const Api = () => {
     const[data,setData]= useState([])
     useEffect(() => {
        

        const getUsers = async () => {
            try{
                const response=await axios.get("https://jsonplaceholder.typicode.com/users")
                setData(response.data);
                console.log(response.data);

            } catch(error){
                console.log(error)

            } 
        }
         getUsers();
     },[]);

  return (
    <>
      <h1>Getting User Data</h1>

      <div className="card-container">
         

        {data.map((item) => (
          <div className="card" key={item.id}>
            <FaUserCircle className="user-icon" />
            <h2>{item.name}</h2>
            <p>
              <strong>Username:</strong> {item.username}
            </p>
            <p>
              <strong>Address:</strong> {item.address.street},{" "}
              {item.address.city}
            </p>
            <p>
              <strong>Website:</strong>{" "}
              <a
                href={`https://${item.website}`}
                target="_blank"
                rel="noreferrer"
              >
                {item.website}
              </a>
            </p>
          </div>
        ))}
      </div>
    </> 
  );
};

export default Api;
