import Announcement from "../components/Announcement";

export default function Home() {
    return (
        <>
            <div className="hero">
                <div>
                    <h1>Maseke Primary School</h1>
                    <p>Empowering Young Minds for a Better Future</p>
                </div>
            </div>

            <div className="container">
                <div className="card">
                    <h2>Welcome</h2>
                    <p>
                        Maseke Primary School is a no-fee public school located in Namakgale,
                        committed to delivering quality education to over 800 learners.
                    </p>
                </div>

                <Announcement />

                <div className="card">
                    <h2>Our Mission</h2>
                    <p>
                        To provide a safe and supportive learning environment that nurtures
                        academic excellence and personal growth.
                    </p>
                </div>

                {/* Facebook embed */}
                <div className="card">
                    <h2>Latest from Facebook</h2>

                    <iframe
                        src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/"
                        width="100%"
                        height="400"
                        style={{ border: "none" }}
                    ></iframe>
                </div>
            </div>
        </>
    );
}