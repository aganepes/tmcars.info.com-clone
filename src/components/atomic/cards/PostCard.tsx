import { Link } from "react-router-dom";

interface PostCardProps {
  image: string;
  dateText: string;
  title: string;
  link: string;
}

export const PostCard: React.FC<PostCardProps> = ({
  image,
  dateText,
  title,
  link,
}) => {
  return (
    <Link
      to={link}
      className="group cursor-pointer w-full max-w-70 min-w-50 rounded-sm bg-secondary border border-border/50 overflow-hidden shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
    >
      <div className="relative w-full h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-3.5 flex flex-col gap-1.5">
        <span className="text-xs text-muted-foreground font-medium">
          {dateText}
        </span>
        <h4 className="text-sm font-medium text-secondary-foreground/80 line-clamp-3 leading-snug group-hover:text-secondary-foreground transition-colors text-justify">
          {title}
        </h4>
      </div>
    </Link>
  );
};

export default PostCard;
