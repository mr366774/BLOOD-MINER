const videos = [
  {
    id: "1",
    title: "Blood Strike - Squad Fight Solo vs Squad Challenge",
    views: "99 views",
    time: "11:44",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "https://www.youtube.com/@Bloodminer-org/videos",
  },
  {
    id: "2",
    title: "I Played BR Ranked on Shutter Island in Blood Strike",
    views: "50 views",
    time: "11:58",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "https://www.youtube.com/@Bloodminer-org/videos",
  },
  {
    id: "3",
    title: "DON'T TRY TO EXECUTE ME | INSANE GAMEPLAY",
    views: "101 views",
    time: "22:08",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "https://www.youtube.com/@Bloodminer-org/videos",
  },
  {
    id: "4",
    title: "UZI AND QBZ | RANDOM SQUAD | INSANE GAMEPLAY",
    views: "64 views",
    time: "11:05",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "https://www.youtube.com/@Bloodminer-org/videos",
  },
  {
    id: "5",
    title: "AKIMBO UZI | INSANE GAMEPLAY | SHUTTER ISLAND",
    views: "128 views",
    time: "18:11",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "https://www.youtube.com/@Bloodminer-org/videos",
  },
  {
    id: "6",
    title: "Blood Strike - Squad Fight Solo vs Squad Challenge #2",
    views: "19 views",
    time: "7:49",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "https://www.youtube.com/@Bloodminer-org/videos",
  },
];

const VideosSection = () => {
  return (
    <section className="py-20 px-4" id="videos">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-glow text-primary uppercase tracking-wider mb-4">
          Latest Videos
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Check out the latest Blood Strike gameplay and challenges
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg overflow-hidden border border-border hover:border-glow transition-all duration-300 hover:box-glow"
            >
              <div className="relative aspect-video bg-secondary">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-primary-foreground ml-1">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 bg-background/80 text-foreground text-xs px-2 py-0.5 rounded font-body">
                  {video.time}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-sm font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-xs text-muted-foreground">{video.views}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.youtube.com/@Bloodminer-org/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-2 rounded-lg font-display text-sm uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-all"
          >
            View All Videos
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideosSection;
