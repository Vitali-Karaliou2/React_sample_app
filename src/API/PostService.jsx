import axios from 'axios';

export const PostService = {
    async getAll() {
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
            return response.data;
        } catch(e) {
            console.log(e);
            return [];
        }
    }
};