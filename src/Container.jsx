import Mycomponent from "./Mycomponent"

const Container = () =>{
  return <div style={{
    width: '100%',
    padding: '2%',
    background: 'lavender',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflowX: 'scroll'
  }}>
      <Mycomponent 
      src="./assets/image.jpg"
      background="yellow" 
      height="auto"
      text='Samsung galaxy ultra 24'
      descr="Samsung ultra is theltest version of samsungs mobile products" />
  

      <Mycomponent background='skyblue'
      height='auto'
      src="./assets/image2.jpg"
       text='Virtual reality of samsung'
      descr="Samsung ultra is theltest version of samsungs mobile products" />


<Mycomponent background='purple'
      height='auto'
      src="./assets/image4.jpg"
       text='Virtual reality of samsung'
      descr="Samsung ultra is theltest version of samsungs mobile products" />


<Mycomponent background='pink'
      height='auto'
      src="./assets/image2.jpg"
       text='Virtual reality of samsung'
      descr="Samsung ultra is theltest version of samsungs mobile products" />


<Mycomponent background='springgreen'
      height='auto'
      src="./assets/image.jpg"
       text='Virtual reality of samsung'
      descr="Samsung ultra is theltest version of samsungs mobile products" />


  </div>
}

export default Container 