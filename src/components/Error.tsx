import React from 'react';
interface ErrorProps { message?: string; onRetry?: () => void; }
const Error: React.FC<ErrorProps> = ({ message = 'Something went wrong. Please try again.', onRetry }) => (
  <div className='flex flex-col items-center justify-center min-h-[300px] gap-6 px-4'>
    <div className='text-center'>
      <div className='text-6xl mb-4'>??</div>
      <h2 className='text-xl font-bold text-white mb-2'>Oops!</h2>
      <p className='text-white/60 max-w-sm'>{message}</p>
    </div>
    {onRetry && (
      <div className='btn-container'>
        <button className='btn-inner' onClick={onRetry}>Try Again</button>
      </div>
    )}
  </div>
);
export default Error;
