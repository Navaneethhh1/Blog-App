import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">BlogSpace</h3>
                        <p className="footer-text">
                            A modern blogging platform for writers and readers.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">About</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Categories</h4>
                        <ul className="footer-links">
                            <li><a href="/?category=technology">Technology</a></li>
                            <li><a href="/?category=lifestyle">Lifestyle</a></li>
                            <li><a href="/?category=travel">Travel</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 BlogSpace. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
