import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostById, clearSelectedPost } from '../features/posts/postsSlice';
import type { RootState, AppDispatch } from '../app/store';
import Loader from '../components/Loader';
import ErrorComp from '../components/Error';
const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { selectedPost, detailLoading, error } = useSelector((state: RootState) => state.posts);
  useEffect(() => {
    dispatch(clearSelectedPost());
    if (id) dispatch(fetchPostById(Number(id)));
    return () => { dispatch(clearSelectedPost()); };
  }, [id, dispatch]);
  if (detailLoading) return <Loader />;
  if (error) return <ErrorComp message={error} onRetry={() => id && dispatch(fetchPostById(Number(id)))} />;
  if (!selectedPost) return null;
  return (
    <div className='detail-page'>
      <button className='back-btn' onClick={() => navigate(-1)}>? Back to Feed</button>
      <div className='detail-card'>
        <div className='detail-img-wrap'>
          <img src={'https://picsum.photos/600/300?random=' + selectedPost.id} alt={selectedPost.title} className='detail-img' />
          <div className='detail-id-badge'>Post #{selectedPost.id}</div>
        </div>
        <div className='detail-content'>
          <div className='detail-meta'>
            <span className='detail-user-badge'><span className='user-dot' /> User {selectedPost.userId}</span>
          </div>
          <h1 className='detail-title'>{selectedPost.title}</h1>
          <p className='detail-body'>{selectedPost.body}</p>
          <div className='detail-footer'>
            <div className='btn-container'>
              <button className='btn-inner' onClick={() => navigate('/')}>? Back to Feed</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PostDetail;
