
const Card = (props) =>{
    const {text, image, background} = props

    return <div style={{
            width: '200px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: background, 
            paddingLeft: '2%', 
            paddingRight: '2%', 
            margin: '10px',
            marginBottom: '50px'
        }}>
            <h4>{text}</h4>
            <img src={image} width={50} height={50} style={{
                borderRadius: '50%'
            }}/>
        </div>
}



const Feature = () => {
    return <div style={{
        display: 'flex', 
        
    }}>
            <Card background="springgreen" text="Free Delivery" image="./assets/image2.jpg" />
            <Card background='blue' text="Payment Methods" image="./assets/image.jpg" />
            <Card background='cyan' text="Available Food" image="./assets/image.jpg" />
            <Card background='deepblue' text="Advertisment " image="./assets/image.jpg" />
            <Card background='#234567' text="Enjoyable Time" image="./assets/image.jpg" />
    </div>
}


export default Feature