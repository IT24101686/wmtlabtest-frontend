export default function ItemCart(props){
    return (
        <div>
            <h1>{props.name}</h1>
            <p>{props.description}</p>
            <p>Price: ${props.price}</p>
            <img src={props.image} alt={props.name} />
        </div>
    )
}