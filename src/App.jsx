import Container from "./Container"
import Navigation from "./Navigation"
import Feature from "./Features"
import Hero from "./Hero"
import Banner from "./Banner"

const App = () => {
  return <div style={{
    margin: '0',
    padding: '0',
    fontFamily: 'cursive'
  }}>
    <Navigation />
    <Hero />
    <Feature />
    <Container />
    <Banner />
  </div>
}


export default App