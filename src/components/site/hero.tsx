// Using inline SVGs for icons to keep the component self-contained, similar to how shadcn uses Lucide icons.
const icons = {
  ArrowRight: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  Twitter: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M22 4s-.7 2.1-2 3.4c-.1 1.7-1.1 2.2-2 2.7-.4.2-.8.5-1.2.7-1.8.6-3.8 1-6 1-2.2 0-4.2-.4-6-1-2-.6-3.8-2.6-4.5-5.2C1.4 6 1.1 5 1 4s-1 1-1 1l-.5 2s-.5 1-.5 1.5c-.3 1.7-.5 3.5-.5 5.2 0 4.2 1.6 8.1 4.5 11.2a15.8 15.8 0 0 0 16 0c2.9-3.1 4.5-7 4.5-11.2 0-1.7-.2-3.5-.5-5.2z" />
    </svg>
  ),
  Linkedin: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  Github: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M15 22s-3-2-3-5a5 5 0 0 1 5-5c1 0 2 0 3 .5" />
      <path d="M9 19c-3 0-5.5-1-7-3 1.5 1.5 4 1 5 2 .5 1 .5 2 1 3 1.5 1.5 2 2.5 3 2.5s1 0 2-.5c1.5-1 2.5-2.5 3-4-1.5-1-3-2-3-4a5 5 0 0 1 5-5c1 0 2 0 3 .5" />
      <path d="M19 19c-2-2-4-3-4-4a4 4 0 0 1 4-4c1 0 2 .5 3 1.5" />
      <path d="M12 2C6.5 2 2 6.5 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.5v-1.7c-2.78.6-3.36-1.34-3.5-1.95-.14-.5-.6-1.2-1-1.7-.35-.38-.85-.8-1.7-1.35-.9-.5-1.5-1.5-1.5-2 0-1.7.9-3.2 2.5-4 1.6-1 3.5-1.5 5.5-1.5 2 0 4 .5 5.5 1.5 1.6.8 2.5 2.3 2.5 4 0 2-1.5 3-3 4-1.5 1-2.5 2.5-3 4v.5c0 .3.18.6.68.5C21.13 20.17 24 16.42 24 12c0-5.5-4.5-10-10-10z" />
    </svg>
  ),
};

const profileImage = "https://placehold.co/200x200/1f2937/d1d5db?text=Photo";

const socialLinks = [
  { href: "#", icon: icons.Twitter },
  { href: "#", icon: icons.Linkedin },
  { href: "#", icon: icons.Github },
];

const HeroSection = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 text-gray-200 p-6 font-inter">
      <div className="w-full max-w-5xl rounded-lg border border-gray-800 bg-gray-900 p-8 shadow-2xl md:p-12">
        <div className="flex flex-col-reverse items-center justify-between gap-8 md:flex-row md:gap-16">
          {/* Left: Text Content */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Hello, I'm <br className="hidden md:inline" />
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Alex Johnson
              </span>
            </h1>
            <p className="max-w-xl text-base text-gray-400 sm:text-lg">
              A passionate web developer specializing in creating modern,
              responsive, and performant web applications.
            </p>
            {/* Call to Action & Social Links */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center rounded-lg bg-white px-4 py-2.5 font-medium text-gray-900 transition-colors hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
              >
                Get in Touch
                <icons.ArrowRight />
              </a>
              <div className="flex items-center gap-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 transition-colors hover:text-emerald-400"
                  >
                    <link.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
          {/* Right: Profile Image */}
          <div className="flex-shrink-0">
            <div className="relative h-40 w-40 sm:h-52 sm:w-52 overflow-hidden rounded-full shadow-lg transition-transform duration-500 ease-in-out hover:scale-105 md:h-64 md:w-64">
              <img
                src={profileImage}
                alt="Alex Johnson"
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://placehold.co/200x200/1f2937/d1d5db?text=Photo";
                }}
              />
              <div className="absolute inset-0 rounded-full ring-2 ring-emerald-400 ring-offset-4 ring-offset-gray-950"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
