import React from 'react'
import './forms.css'

const Forms = () => {
    const submitForm = () =>{
        alert('Registered successfully')
    }
    alert("this is alert")
  return (
    
    
    <div style={{textAlign: 'center', marginTop: '100px'}}>
      
      <form className="registerform" onSubmit={(e) => {e.preventDefault(); submitForm()}}>
        <h1>Register Form</h1>
        <hr/>
        <div className="formgroup">
          <label>Name</label>
          <input type="text" className="inputfield" placeholder="Enter name" required/>
        </div>
        
        <div className="formgroup">
          <label>Email</label>
          <input type="email" className="inputfield" placeholder="Enter email" required/>
        </div>

        <div className="formgroup">
          <label>password</label>
          <input type="password" className="inputfield" placeholder="enter password" required/>
        </div>

        <div className="formgroup">
          <label>Confirm password</label>
          <input type="password" className="inputfield" placeholder="Enter again" required/>
        </div>

        <div className="formgroup">
          
          <input type="checkbox"required/>
          <label>I agree terms and conditions</label>
          <label>I agree terms and conditions</label>
          <h5>please tick</h5>
        </div>
        
        <button type="submit" className="submitbtn">Register</button>
      </form>

      
    </div>
    
    
  )
}

export default Forms
