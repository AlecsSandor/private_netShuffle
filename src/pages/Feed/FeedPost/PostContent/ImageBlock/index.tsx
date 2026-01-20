import classes from "./styles.module.scss";

export const ImageBlock = ({ src }: { src: string }) => {
  return (
    <div className={classes.Image}>
      <img src={src} alt="" />
    </div>
  );
};
