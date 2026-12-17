import axios from "axios"

const api = axios.create({
    baseURL:"https://api.currentsapi.services/v1/",
    timeout: 10000
})

const getNewsData = async()=>{
    try {
        const response =  await api.get('latest-news', {
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_CURRENTS_API_KEY}` 
            }
        });
    console.log(response.data)
    return response.data;
       
    } catch (error) {
        console.error("News API Error:", error);
        throw  error
    }
}
export {
    api ,getNewsData
}
