import { Music, Youtube, Instagram } from 'lucide-react';

interface LinkCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  color: string;
}

function LinkCard({ icon, title, description, href, color }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-full"
    >
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:bg-gray-800/70 hover:border-gray-600 hover:shadow-xl hover:shadow-black/20">
        <div className="flex items-center gap-4 mb-3">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${color}`}
          >
            {icon}
          </div>
          <h3 className="text-xl font-semibold text-white group-hover:text-gray-100">
            {title}
          </h3>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed ml-16">
          {description}
        </p>
      </div>
    </a>
  );
}

function App() {
  const links = [
    {
      icon: <Music className="w-6 h-6 text-white" />,
      title: 'Spotify — Song',
      description: 'Stream the latest track by PAALAS on Spotify.',
      href: 'https://open.spotify.com/track/4a2NCOpxJxkX21OLSx21K6?si=028687926f3b46e0',
      color: 'bg-[#1DB954]',
    },
    {
      icon: <Music className="w-6 h-6 text-white" />,
      title: 'Spotify — Artist Profile',
      description: 'Follow PAALAS on Spotify for all new releases and updates.',
      href: 'https://open.spotify.com/artist/3YmtmZPpxuX9EvwTf4QfBs?si=bkJakO6PQUGhfQ-Sp5k_6Q',
      color: 'bg-[#1DB954]',
    },
    {
      icon: <Youtube className="w-6 h-6 text-white" />,
      title: 'YouTube — Music Video',
      description: 'Watch the official music video on YouTube.',
      href: 'https://youtu.be/j38vBmJx_yk?si=6XhpGMlaA6kA-MSA',
      color: 'bg-[#FF0000]',
    },
    {
      icon: <Instagram className="w-6 h-6 text-white" />,
      title: 'Instagram — Artist Profile',
      description: 'Follow PAALAS on Instagram for behind-the-scenes and updates.',
      href: 'https://www.instagram.com/paalas_?igsh=MWVqaWlqaWtycWoweA==',
      color: 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800/20 via-transparent to-transparent"></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <div className="inline-block mb-6">
              <img 
                src="https://lh3.googleusercontent.com/d/1RuJrkpds4JlqoQHR-u0XhEpTGczPsSqI=s400" 
                alt="PAALAS Profile" 
                className="w-24 h-24 rounded-full border-4 border-gray-700/50 shadow-2xl object-cover"
              />
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 tracking-tight">
              PAALAS
            </h1>

            <p className="text-gray-400 text-lg tracking-wide">
              Singer • Song Writer •  Music Producer 
            </p>
          </div>

          <div className="space-y-4">
            {links.map((link, index) => (
              <LinkCard key={index} {...link} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">
              © 2024 PAALAS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
