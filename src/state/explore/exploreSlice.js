import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPosts = createAsyncThunk('explore/fetchPosts', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
  if(!res.ok) throw new Error('Network error');
  return await res.json();
});

const exploreSlice = createSlice({
  name: 'explore',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchPosts.pending, (state)=>{ state.status='loading'; state.error=null; })
      .addCase(fetchPosts.fulfilled, (state, action)=>{ state.status='succeeded'; state.items=action.payload; })
      .addCase(fetchPosts.rejected, (state, action)=>{ state.status='failed'; state.error=action.error?.message || 'Unknown error'; });
  }
});

export default exploreSlice.reducer;
