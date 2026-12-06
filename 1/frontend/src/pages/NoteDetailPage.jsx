import React, { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import api from '../lib/axios';
import { LoaderIcon, Trash2Icon, ArrowLeftIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setloading] = useState(true);
  const [saving, setsaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();
  console.log({ id });

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);

      } catch (error) {
        console.log("Error in fetching notes", error);
        toast.error("failed to fetch note")
      } finally {
        setloading(false);
      }
    }
    fetchNote();
  }, [id])

  const handleDelete = async () => {
    if(!window.confirm("Are you sure you want to delete the note")) return;
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note Deleted")
      navigate('/');
    }
    catch(error){
      console.log("Error deleting notes:", error);
      toast.error("Failed to Delete Notes");
    }
  }
  const handleSaving = async () => {
    if (!note.title.trim()|| !note.content.trim()) {
      toast.error("Please add a title and a content");
      return;
    }
    setsaving(true);
    try {
      await api.put(`/notes/${id}` , note)
      toast.success("Note Updated Sucessfully");
      navigate('/');
    } catch (error) {
     console.log("Error updating notes:", error);
     toast.error("Failed to update Notes"); 
    }finally{
      setsaving(false)
    }
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='animate-spin size-10' />
      </div>
    )
  }

  return (
<div className='min-h-screen bg-base-200'>
  <div className='container mx-auto px-4 py-8'>
    <div className='max-w-2xl mx-auto'>
      <div className="flex items-center justify-between mb-6">
        <Link to="/" className="btn btn-ghost">
          <ArrowLeftIcon className="h-5 w-5" />
          Back to Notes
        </Link>
        <button onClick={handleDelete} className="btn btn-error btn-outline">
          <Trash2Icon className="h-5 w-5" />
          Delete Note
        </button>
      </div>

      <div className="card bg-base-100">
        <div className="card-body ">
          <div className="flex flex-col gap-2 mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input input-bordered w-full"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-2 mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32 w-full"
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>

              <div className='card-actions justify-end'>
                <button className='btn btn-primary' disabled={saving} onClick={handleSaving}>
                  {saving ? "Saving.." : "Save Changes"}
                </button>
              </div>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}

export default NoteDetailPage
