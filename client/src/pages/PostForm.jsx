import React, { useState, useEffect } from 'react';
import API from '../services/api';

export default function PostForm({ initial = {}, onSaved }){
  const [title, setTitle] = useState(initial.title || '');
  const [content, setContent] = useState(initial.content || '');
  const [category, setCategory] = useState(initial.category?._id || '');
  const [image, setImage] = useState(null);
  const [cats, setCats] = useState([]);

  useEffect(()=>{ (async()=>{ const res = await API.get('/categories'); setCats(res.data); })(); }, []);

  const uploadImage = async () => {
    if (!image) return null;
    const form = new FormData(); form.append('image', image);
    const res = await API.post('/uploads', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    return res.data.url;
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const featuredImage = await uploadImage();
      const payload = { title, content, category, featuredImage };
      const res = await API.post('/posts', payload);
      onSaved && onSaved(res.data);
    } catch (err) { console.error(err); alert('Error saving'); }
  };

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Content" />
      <select value={category} onChange={e=>setCategory(e.target.value)}>
        <option value="">-- choose category --</option>
        {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <input type="file" onChange={e=>setImage(e.target.files[0])} />
      <button>Create</button>
    </form>
  );
}
