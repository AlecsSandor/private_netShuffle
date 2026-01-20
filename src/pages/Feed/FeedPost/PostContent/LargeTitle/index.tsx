import classes from "./styles.module.scss";

export const LargeTitle = ({ text }: { text: string }) => {
  return <h1 className={classes.LargeTitle}>{text}</h1>;
};
