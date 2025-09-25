import Image from "next/image";
import Link from "next/link";

const Header = () => (
  <header className="bg-[#002147] text-white py-6 shadow">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
      <div className="flex items-center gap-4">
        <Image
          src="/images/lucknow-university-logo.png"
          alt="Lucknow University Logo"
          width={60}
          height={60}
          className="rounded bg-white p-1"
        />
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            International World Tourism Day Celebration
          </h1>
          <p className="text-sm md:text-base">
            Organized by{" "}
            <Link
              href="https://www.lkouniv.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Lucknow University
            </Link>
          </p>
        </div>
      </div>
      <nav className="mt-4 md:mt-0 flex gap-6">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <Link href="/certificate" className="hover:underline">
          Generate Certificate
        </Link>
        {/* Add more navigation links if needed */}
      </nav>
    </div>
  </header>
);

export default Header;