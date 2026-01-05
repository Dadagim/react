


const Image = () => {
    return <>
    <div>
        <img src="./assets/image6.png" alt="" style={{
        width: '400px',
        height: '350px'

    }}/>
    </div>
    </>
}

const Banner = () =>{
    return <div
    style={{
        display:'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: '2%',
        background:'green',
        borderRadius: '30px'
    }}>
        <div>
            <h2 style={{
                fontSize: '2rem',
                color :'white'
            }}>Shope the brands<br></br> of smart watch</h2>
            <p style={{
                color: '#aaa'
            }}>smart watch advanced simplicity and flexibility for you.</p>
        </div>
        <Image />
        <div>
            <h2 style={{
                fontSize: '2rem',
                color :'white'
            }}>Samsung smart watches </h2>
            <p style={{
                color: '#aaa'
            }}>simple to use with storage of 64 / 4 igh quality.</p>
        </div>

    </div>
}

export default Banner