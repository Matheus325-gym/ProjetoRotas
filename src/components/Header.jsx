import {Link} from "react-router-dom"

const Header = () => {
  return (
    <section className='nav'>
      <Link to="/">Home</Link>
      <Link to="/produto">produto</Link>
      <Link to="/login">Login</Link>
      <Link to="/sobre">Sobre</Link>
    </section>
  )
}

export default Header