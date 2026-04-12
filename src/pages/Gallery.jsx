import img1 from "../assets/gallery/1.jpeg";
import img2 from "../assets/gallery/2.jpeg";
import img3 from "../assets/gallery/3.jpeg";
import img4 from "../assets/gallery/4.jpeg";
import img5 from "../assets/gallery/5.jpeg";
import img6 from "../assets/gallery/6.jpeg";
import img7 from "../assets/gallery/7.jpeg";
import img8 from "../assets/gallery/8.jpeg";
import img9 from "../assets/gallery/9.jpeg";
import img10 from "../assets/gallery/10.jpeg";
import img11 from "../assets/gallery/11.jpeg";
import img12 from "../assets/gallery/12.jpeg";
import img13 from "../assets/gallery/13.jpeg";
import img14 from "../assets/gallery/14.jpeg";
import img15 from "../assets/gallery/15.jpeg";
import img16 from "../assets/gallery/16.jpeg";
import img17 from "../assets/gallery/17.jpeg";
import img18 from "../assets/gallery/18.jpeg";

export default function Gallery() {
    return (
        <div className="container">
            <h1>School Gallery</h1>

            <div className="gallery">
                <img src={img1} />
                <img src={img2} />
                <img src={img3} />
                <img src={img4} />
                <img src={img5} />
                <img src={img6} />
                <img src={img7} />
                <img src={img8} />
                <img src={img9} />
                <img src={img10} />
                <img src={img11} />
                <img src={img12} />
                <img src={img13} />
                <img src={img14} />
                <img src={img15} />
                <img src={img16} />
                <img src={img17} />
                <img src={img18} />
            </div>
        </div>
    );
}