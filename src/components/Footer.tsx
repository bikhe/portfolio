import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-text">
        © {new Date().getFullYear()} bikhe
      </p>
    </footer>
  );
};

export default Footer;
