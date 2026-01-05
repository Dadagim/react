const Content = () =>{
    return <div>
        <h2 style={{fontSize: '2rem'}}>Shopify With Dagi-Express</h2>
        <p>Shopify is one of the best ecommerce website <br></br>for both producer and cients with flexible time and speeed of delivery</p>
        <button style={{
            padding: '3%',
            background: 'orange',
            border:'none',
            fontSize: 'medium',
            fontWeight: '500'
        }}>Start Shoping</button>
    </div>
}

const Image  = () => {
    return <div>
        <img src="./assets/image5.png" width={450} height={450} style={{
            borderRadius: '50px',
            // boxShadow: '0 0 10px #000',
            background: 'none',
            padding: '15%'

        }} />
    </div>
}


const Hero = () => {
    return <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'lavender',
        height:'100vh',
    }}>
 
        <Content />
        <Image />
       
    </div>
}

export default Hero