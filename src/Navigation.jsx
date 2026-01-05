const Links = (props) => {
    const {text} = props;
    return <li style={{
        margin: '10px',
        listStyle: 'none'
    }}>
        <a href="#" style={{
            textDecoration:'none',
            color: 'black'
        }}>{text}</a>
    </li>
}

const Navigation = () => {
    return <div style={{background: 'white', position: 'sticky', top: '0'}}>
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
        }}>
            <h2>Logo</h2>
            <ul style={{
            display: 'flex',
        }}>
               <Links text='Home' />
               <Links text='About' />
               <Links text='Contact' />
               <Links text='Login' />
            </ul>
        </div>
    </div>
}

export default Navigation