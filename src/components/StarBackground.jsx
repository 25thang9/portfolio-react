
const stars = Array.from({ length: 220 }, (_, index) => ({
  id: index,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 1.8 + 0.8,
  delay: Math.random() * -4,
  sparkle: index % 8 === 0,
  color: ['#ffffff', '#f9a8d4', '#d8b4fe', '#fce7f3'][index % 4],
}));

export default function StarBackground() {
  return (
    <div className="star-background" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className={`night-star ${
            star.sparkle ? 'sparkle-star' : ''
          }`}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            color: star.color,
            backgroundColor: star.color,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      <span className="shooting-star shooting-star-1" />
      <span className="shooting-star shooting-star-2" />
      <span className="shooting-star shooting-star-3" />
    </div>
  );
}
