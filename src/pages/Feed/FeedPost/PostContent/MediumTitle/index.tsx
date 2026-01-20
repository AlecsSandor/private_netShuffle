import classes from "./styles.module.scss";

interface MediumTitleProps {
  text: string;
}

export const MediumTitle = ({ text }: MediumTitleProps) => {
  return <h2 className={classes.MediumTitle}>{text}</h2>;
};
