import ItemCart from './itemcart'
export default function OnSale(){

    return (
        <div>
            <h1>On Sale</h1>
            <ItemCart name="Product 1" description="This is product 1" price={19.99} image="https://via.placeholder.com/150"
            />
    
            <ItemCart name="Product 2" description="This is product 2" price={29.99} image="https://via.placeholder.com/150"    
             />
             ItemCart name="Product 3" description="This is product 3" price={39.99} image="https://via.placeholder.com/150"
        </div>

        

    )
}