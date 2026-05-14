import axios from 'axios';
const createApi = () =>
	axios.create({
		baseURL: 'https://shoplab-geeks.up.railway.app/api/v1',
		headers: {
			'Content-Type': 'application/json',
		},
	});

const $mainApi = createApi();
const response = axios.get(
	'https://shoplab-geeks.up.railway.app/api/v1/products',
);
const response2 = await $mainApi.get('/products');
export { $mainApi };
