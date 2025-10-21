import React from 'react';
import { Link } from 'react-router-dom';
export default function PostCard({ post }){
  return (
    <article style={{ border: '1px solid #eee', padding: 12, marginBottom: 8 }}>
      <h3><Link to={'/posts/'+post._id}>{post.title}</Link></h3>
      <div>{post.category?.name}</div>
      <p>{post.content?.slice(0,150)}...</p>
    </article>
  );
}
