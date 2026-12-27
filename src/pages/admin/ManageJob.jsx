import React, { useState } from 'react'
import { http, SERVER_URL } from '../../api/api'

export default function ManageJob() {
    var [title,setTitle]=useState('')
    var [description,setDescription]=useState('')
    var [skills,setSkills]=useState('')

    function handleSubmit(e)
    {
        e.preventDefault()
        http.post("/jobs",{title,description,skills}).then(result=>{
            alert(result.data.message)
        })
    }

    return (
        <div style={{padding:'20px'}}>

            <h1 className='text-center'>Manage Job</h1>

            <form style={{width:'50%',margin:'auto auto'}} onSubmit={handleSubmit}>
                <label>Title</label>
                <input type='text' name='title' placeholder='Enter title' value={title} onChange={(e)=>setTitle(e.target.value)}/>
                <br/>

                <label>Description</label>
                <textarea name='description' placeholder='Enter Description' value={description} onChange={(e)=>setDescription(e.target.value)}></textarea>
                <br/>

                <label>Skills</label>
                <textarea name='skills' placeholder='Enter Skills' value={skills} onChange={(e)=>setSkills(e.target.value)}></textarea>
                <br/><br/>

                <input type='submit' className='btn'/>
            </form>
        </div>
    )
}