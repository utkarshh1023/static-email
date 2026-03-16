import axios from 'axios';

const baseURL = 'http://localhost:8080/api/v1/' // Replace with your API base URL

export const customAxios = axios.create({
    baseURL: baseURL,});
   