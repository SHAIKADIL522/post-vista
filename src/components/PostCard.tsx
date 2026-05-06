import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Post } from '../features/posts/postsSlice';
import { truncateText } from '../utils/truncateText';
interface PostCardProps { post: Post; }
const PostCard: React.FC<PostCardProps> = memo(({ post }) => {
  const navigate = useNavigate();
  const title = truncateText(post.title, 50);
  const body = truncateText(post.body, 90);
  return (
    <div className='post-card' onClick={() => navigate('/item/' + post.id)}>
      <div className='post-card-inner'>
        <div className='post-card-img-wrap'>
          <img src={'https://picsum.photos/200?random=' + post.id} alt={post.title} loading='lazy' className='post-card-img' />
          <div className='post-id-badge'>#{post.id}</div>
        </div>
        <div className='post-card-body'>
          <p className='post-card-user'>User {post.userId}</p>
          <h3 className='post-card-title'>{title.text}{title.truncated ? '…' : ''}</h3>
          <p className='post-card-desc'>{body.text}{body.truncated && <span className='read-more'> Read More…</span>}</p>
          <div className='post-card-footer'>
            <div className='btn-container'>
              <button className='btn-inner' onClick={(e) => { e.stopPropagation(); navigate('/item/' + post.id); }}>Read More</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
PostCard.displayName = 'PostCard';
export default PostCard;
