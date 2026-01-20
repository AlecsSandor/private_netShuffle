import classes from "./styles.module.scss";

interface TextSlide {
  title: string;
  caption?: string;
  image?: string;
}

interface Props {
  items: TextSlide[];
}

export const TextCarousel = ({ items }: Props) => {
  return (
    <div className={classes.Wrapper}>
      <div className={classes.Carousel}>
        {items.map((item, i) => (
          <div key={i} className={classes.Slide}>
            {item.image && (
              <div className={classes.ImageWrapper}>
                <img src={item.image} alt={item.title} />
              </div>
            )}

            <h2>{item.title}</h2>

            {item.caption && <p>{item.caption}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};
