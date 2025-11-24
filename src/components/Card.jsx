import './Card.scss'
function Card({icon, title, description, alt}) {
    return (
        <div className="card">
            <div className="cartDesc displayFlex alignCenter"><img className='mr8' src={icon} alt={alt} /> <h4>{title}</h4></div>
            <p>{description}</p>
        </div>
    )
}
export default Card