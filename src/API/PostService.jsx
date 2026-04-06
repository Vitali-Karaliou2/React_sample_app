import axios from 'axios';

export const PostService = {
  async getAll() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    return response.data;
  },
};
