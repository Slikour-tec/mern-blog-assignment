import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

export default function PostView(){
  const { id } = useParams();
  const [postData, setPostData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  useEffect(()=>{ (async()=>{ const res = await API.get(`/posts/${id}`); setPostData(res.data); setLoading(false); })(); }, [id]);
  const submitComment = async () => {
    if(!comment) return;
    // optimistic update
    setPostData(s => ({ ...s, comments: [{ content: comment, createdAt: new Date().toISOString(), authorName: 'You' }, ...s.comments] }));
    setComment('');
    try { await API.post(`/posts/${id}/comments`, { content: comment }); } catch (err) { console.error(err); }
  };
  if (loading) return <div>Loading...</div>;
  const { post, comments } = postData;
  return (
    <div>
      <h2>{post.title}</h2>
      {post.featuredImage && <img src={post.featuredImage} alt="featured" />}
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      <h3>Comments</h3>
      <div>{comments.map((c,i) => <div key={i}>{c.authorName}: {c.content}</div>)}</div>
      <textarea value={comment} onChange={e=>setComment(e.target.value)} />
      <button onClick={submitComment}>Add comment</button>
    </div>
  );
}
