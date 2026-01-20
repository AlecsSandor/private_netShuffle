import React from 'react';
import clsx from 'clsx';
import classes from './styles.module.scss';

export interface DividerProps {
  text?: string;
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ text = 'or', className }) => {
  return (
    <div className={clsx(classes['login-form__divider'], className)}>
      <div className={classes['login-form__divider-line']} />
      <span className={classes['login-form__divider-text']}>{text}</span>
      <div className={classes['login-form__divider-line']} />
    </div>
  );
};

export default Divider;
