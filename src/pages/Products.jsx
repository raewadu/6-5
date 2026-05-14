import React from 'react';
import { useProductQuery } from '../store/products-query';

const Products = () => {
	const { data, isPending } = useProductQuery();
	if (isPending) return <div>Loading...</div>;
	return (
		<div>
			<div>
				{data.map((product) => (
					<div key={product._id}>
						<div>
							<img src={product.image} alt={`${product.name}`} />
						</div>
						<div>
							<h3>{product.name}</h3>
							<p>{product.description}</p>
						</div>
						<p>{product.price}</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default Products;
