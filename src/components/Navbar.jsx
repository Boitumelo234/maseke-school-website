// import logo from "../assets/logo.png";

export default function Navbar() {
    return (
        <div className="nav">
            <div style={{ display: "flex", alignItems: "center" }}>
                {/*<img src={logo} alt="logo" width="50" />*/}
                <h3 style={{ marginLeft: "10px" }}>Maseke Primary School</h3>
            </div>

            <div>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/gallery">Gallery</a>
                <a href="/contact">Contact</a>
            </div>
        </div>
    );
}