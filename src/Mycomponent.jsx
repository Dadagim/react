

const Mycomponent = (props) => {
  const {children, background, height, text, src, descr} = props;
  return <div>
    <div style={{
      background: background,
      height: height,
      display:'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      flexDirection: 'column',
      padding: '10px',
      borderRadius: '10px',
      margin: '20px'
    }}>

      <div>
        <img src={src} width={200} height={190} style={{
        borderRadius: '10px'
      }}></img>
        <h2>{text}</h2>
        <p>{descr}</p>
        <button style={{
          width: '70px',
          height: '30px',
          borderRadius: "5px",
          background: 'lavender'
        }}>Buy</button>
      </div>

  
    </div>
  </div>
}

export default Mycomponent