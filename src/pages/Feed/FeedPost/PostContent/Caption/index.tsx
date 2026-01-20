import classes from "./styles.module.scss";

export const Caption = ({ text }: { text: string }) => {
  return <p className={classes.Caption}>{text}</p>;
};
