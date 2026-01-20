import classes from "./styles.module.scss";
import { FeedItem, FeedContentBlock } from "../../../types/";
import { LargeTitle } from "./PostContent/LargeTitle";
import { MediumTitle } from "./PostContent/MediumTitle";
import { Caption } from "./PostContent/Caption";
import { ImageBlock } from "./PostContent/ImageBlock";
import { ImageCarousel } from "./PostContent/ImageCarousel";
import { TextCarousel } from "./PostContent/TextCarousel";

interface Props {
  post: FeedItem;
}

const renderBlock = (block: FeedContentBlock, index: number) => {
  switch (block.type) {
    case "largeTitle":
      return <LargeTitle key={index} {...block.data} />;
    case "mediumTitle":
      return <MediumTitle key={index} {...block.data} />;
    case "caption":
      return <Caption key={index} {...block.data} />;
    case "image":
      return <ImageBlock key={index} {...block.data} />;
    case "imageCarousel":
      return <ImageCarousel key={index} {...block.data} />;
    case "textCarousel":
      return <TextCarousel key={index} {...block.data} />;
    default:
      return null;
  }
};

export const FeedPost = ({ post }: Props) => {

  function formatHomepage(url: string) {
    return url
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "");
  }

  function timeAgo(isoDate: string): string {
    const now = new Date();
    const past = new Date(isoDate);
    const seconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return "just now";
    if (minutes < 60) return `${minutes} min${minutes > 1 ? "s" : ""} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
    if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
    return `${years} year${years > 1 ? "s" : ""} ago`;
  }

  return (
    <div className={classes.FeedPost}>
      <div className={classes.Card}>

        <div className={classes.headerWrapper}>

          {/* Source */}
          <div className={classes.postSourceWrapper}>

            <img
              className={classes.siteFav}
              src={post.site.favicon}
              alt={post.site.favicon}
            />
            <span className={classes.postSource}>{post.site?.homepage && formatHomepage(post.site.homepage)}</span>
          </div>

        </div>

        {/* Dynamic body */}
        <div className={classes.Body}>
          {post.content.slice(0, 3).map(renderBlock)}
        </div>

        {/* Time */}
        <div className={classes.postTimeWrapper}>
          <span className={classes.postTime}>{timeAgo(post.date_created)}</span>
        </div>

      </div>
    </div>
  );
};
