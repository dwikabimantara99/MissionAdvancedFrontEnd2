import { Star } from "lucide-react";

export default function Rating({ value }) {
  return (
    <div className="rating" aria-label={`Rating ${value}`}>
      <span className="stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((item) => (
          <Star
            key={item}
            size={18}
            fill={item < 3 ? "#f9d923" : "#e6e6e6"}
            color={item < 3 ? "#f9d923" : "#e6e6e6"}
          />
        ))}
      </span>
      <a href="#home">{value}</a>
    </div>
  );
}
