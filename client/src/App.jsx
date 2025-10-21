import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import PostView from './pages/PostView';
import PostForm from './pages/PostForm';
import { PostsProvider } from './context/PostsContext';

export default function App(){
  return (
    <PostsProvider>
      <nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
        <Link to="/">Home</Link> | <Link to="/create">Create</Link>
      </nav>
      <main style={{ padding: 12 }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/posts/:id' element={<PostView />} />
          <Route path='/create' element={<PostForm onSaved={(p)=>window.alert('Saved: '+p._id)} />} />
        </Routes>
      </main>
    </PostsProvider>
  );
}
