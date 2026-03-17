import './Banner.css'

function Banner (props) {

    return (
        <div className='banner'>
            <div className='bannerImage'><img src={props.image1} alt=""/></div>
                <div>
                    <p>{props.info}</p>
                    <br/>
                    <h1>{props.title}</h1>
                    <br/>
                    <button>{props.buttonText}</button>
                </div>
            <div className='bannerImage'><img src={props.image2} alt=""/></div>
        </div>
    )
}

export default Banner