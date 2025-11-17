
const baseUrl = "https://api.escuelajs.co/api/v1/";
export async function getData(endpoint) {
    const response = await fetch(baseUrl + endpoint);
    const data = await response.json();
    console.log(data);
    return data;
}
