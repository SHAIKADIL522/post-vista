import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchPostsAPI, fetchPostByIdAPI } from './postsAPI';

export interface Post { userId: number; id: number; title: string; body: string; }
interface PostsState { posts: Post[]; selectedPost: Post | null; loading: boolean; detailLoading: boolean; error: string | null; }
const initialState: PostsState = { posts: [], selectedPost: null, loading: false, detailLoading: false, error: null };

export const fetchPosts = createAsyncThunk('posts/fetchAll', async (_, { rejectWithValue }) => {
  try { const res = await fetchPostsAPI(); return res.data as Post[]; }
  catch { return rejectWithValue('Failed to fetch posts. Please try again.'); }
});
export const fetchPostById = createAsyncThunk('posts/fetchById', async (id: number, { getState, rejectWithValue }) => {
  const state = getState() as { posts: PostsState };
  const existing = state.posts.posts.find((p) => p.id === id);
  if (existing) return existing;
  try { const res = await fetchPostByIdAPI(id); return res.data as Post; }
  catch { return rejectWithValue('Failed to fetch post details.'); }
});
const postsSlice = createSlice({
  name: 'posts', initialState,
  reducers: { clearSelectedPost(state) { state.selectedPost = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchPosts.fulfilled, (state, action) => { state.loading = false; state.posts = action.payload; })
      .addCase(fetchPosts.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(fetchPostById.pending, (state) => { state.detailLoading = true; state.error = null; })
      .addCase(fetchPostById.fulfilled, (state, action) => { state.detailLoading = false; state.selectedPost = action.payload; })
      .addCase(fetchPostById.rejected, (state, action) => { state.detailLoading = false; state.error = action.payload as string; });
  },
});
export const { clearSelectedPost } = postsSlice.actions;
export default postsSlice.reducer;
