import Link from "next/link";

const Footer = () => (
  <footer className="bg-[#002147] text-white py-4 mt-auto">
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
      <span>
        Developed by Ghanshyam Singh | Contact:{" "}
        <a href="mailto:ghanshyam2005singh@gmail.com" className="underline">
          ghanshyam2005singh@gmail.com
        </a>
      </span>
      <span>
        © {new Date().getFullYear()}{" "}
        <Link
          href="https://www.lkouniv.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Lucknow University
        </Link>
      </span>
    </div>
  </footer>
);

export default Footer;