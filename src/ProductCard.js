import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
function ProductCard({ product }) {
  return (
    <div>
      <img src={product.image} alt={product.title} width="100" />
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
      <Rating name="size-small" defaultValue={2} size="small" />
    </div>
  );
}

export default ProductCard;