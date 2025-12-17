import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}> <b>Sri Lanka travel</b></h2>

      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/destination" style={styles.link}>Destination</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "60px",
    backgroundColor: "rgba(0, 40, 20, 0.9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 25px",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  logo: {
    color: "#eafff1",
    margin: 0,
  },

  link: {
    color: "#eafff1",
    marginLeft: "20px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Navbar;
