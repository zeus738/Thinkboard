import { ArrowLeftIcon, DiagramFlowVertical } from 'lucide-react';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast'
import axios from 'axios';
import api from '../lib/axios';
const CreatePage = () => {
  const [Title , setTitle] = useState("");
  const [Content , setContent]  = useState("");
  const [Loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handlesubmit = async (e)=>{
    e.preventDefault();//when we submit the form this prevent's from refreshing the page
    if (!Title.trim() || !Content.trim()) {
      toast.error("All fields are required");
      return;
    }
    else{
      setLoading(true)
      try {
        await api.post("/notes",{
          title : Title,
          content : Content
        })
        toast.success("Note Created Sucessfully");
        navigate("/");
      } catch (error) {
        console.log("Error creating note" , error);
        if (error.response.status == 429) {
          toast.error("Too many request")
        }else{
          toast.error("Failed to create note")
        }
      }finally{
        setLoading(false)
      }
    }
    
    
  }
  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-2xl mx-auto'>
        <Link to = {'/'}>
        <button className='btn btn-ghost mb-6'>
          <ArrowLeftIcon className='size-5'/>
          Back to Notes
        </button>
        </Link>
        <div className='card bg-base-100'>
          <div className='card-body'>
            <h2 className='card-title text-2xl mb-4'>
              Create New Note
            </h2>
            <form onSubmit={handlesubmit}>
              <div className="flex flex-col gap-2 mb-4">
                <label className='label'>
                  <span className='label-text'>Title</span>
                </label>
                <input type="text" placeholder='Note Title' className='input input-bordered w-full' value={Title} onChange={(e)=>setTitle(e.target.value)}/>
              </div>

              <div className="flex flex-col gap-2 mb-4">
                <label className='label'>
                  <span className='label-text'>Content</span>
                </label>
                <textarea placeholder='Write Your Notes Here' className='textarea textarea-bordered h-32 w-full' value={Content} onChange={(e)=>setContent(e.target.value)}/>
              </div>
              <div className='card-actions justify-end'>
                <button type="submit" className='btn btn-primary' disabled = {Loading}>
                  {Loading ? "Creating..." : "Create Note"}
                </button>
              </div>
            </form>
          </div>
        </div>
        </div>

      </div>
    </div>
  )
}

export default CreatePage
