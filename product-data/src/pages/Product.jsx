import productData from "./productData";
import "./Product.css";

function Product({name, price, category, brand, image}){

    return(

        <div className="product-info">

            <img src={image} alt={name} className="image"/>

            <h2>{name}</h2>
            <p>Price: {price}</p>
            <p>Category: {category}</p>
            <p>Brand: {brand}</p>        
        </div>
    );
}

function ProductList(){
    return(
        <div className="product-list">
            {productData.map((products) =>(
            
            <Product
            key = {products.id}
            image = {products.image}
            name = {products.name}
            price = {products.price}
            brand = {products.brand}
            category = {products.category}
            />
            
           ))}
        </div>
    );
}

export default ProductList;