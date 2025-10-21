import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const PostsContext = createContext();
export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState({});
  const fetchPosts = async (params = {}) => {
    const res = await API.get('/posts', { params });
    setPosts(res.data.data);
    setMeta(res.data.meta);
  };
  useEffect(() => { fetchPosts(); }, []);
  return <PostsContext.Provider value={{ posts, meta, fetchPosts, setPosts }}>{children}</PostsContext.Provider>;
};
