import React, { useContext, useState } from 'react';
import { PostsContext } from '../context/PostsContext';
import PostCard from '../components/PostCard';

export default function Home(){
  const { posts, meta, fetchPosts } = useContext(PostsContext);
  const [search, setSearch] = useState('');
  const onSearch = (e) => { e.preventDefault(); fetchPosts({ search }); };
  return (
    <div>
      <h1>Posts</h1>
      <form onSubmit={onSearch}><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search"/><button>Search</button></form>
      <div>{posts.map(p => <PostCard key={p._id} post={p} />)}</div>
      <div>Page {meta?.page} — Total {meta?.total}</div>
    </div>
  );
}
