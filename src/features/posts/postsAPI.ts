import axios from 'axios';
const API_URL = 'https://jsonplaceholder.typicode.com/posts';
export const fetchPostsAPI = () => axios.get(API_URL);
export const fetchPostByIdAPI = (id: number) => axios.get(API_URL + '/' + id);