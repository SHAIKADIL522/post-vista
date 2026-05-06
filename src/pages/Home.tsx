import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/posts/postsSlice';
import type { RootState, AppDispatch } from '../app/store';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import ErrorComp from '../components/Error';
const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { posts, loading, error } = useSelector((state: RootState) => state.posts);
  const [search, setSearch] = useState('');
  useEffect(() => { if (posts.length === 0) dispatch(fetchPosts()); }, [dispatch, posts.length]);
  const filtered = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  if (loading) return <Loader />;
  if (error) return <ErrorComp message={error} onRetry={() => dispatch(fetchPosts())} />;
  return (
    <div className='home-page'>
      <div className='home-hero'>
        <h1 className='home-title'>Explore <span className='gradient-text'>PostVista</span></h1>
        <p className='home-subtitle'>Discover stories, ideas, and perspectives from the community.</p>
        <div className='search-wrap'>
          <input className='search-input' type='text' placeholder='Search posts...' value={search} onChange={e => setSearch(e.target.value)} />
          <span className='search-icon' style={{fontSize:'1.1rem'}}>&#128269;</span>
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className='no-results'>No posts found for '{search}'</div>
      ) : (
        <div className='posts-grid'>{filtered.map(post => <PostCard key={post.id} post={post} />)}</div>
      )}
    </div>
  );
};
export default Home;