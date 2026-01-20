import clsx from "clsx";
import classes from "./styles.module.scss";

type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
};

const Toggle = ({ checked, onChange, label, disabled = false }: ToggleProps) => {
  return (
    <label
      className={clsx(classes.toggleWrapper, {
        [classes.disabled]: disabled,
      })}
    >
      {label && <span className={classes.label}>{label}</span>}

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={clsx(classes.toggle, {
          [classes.checked]: checked,
        })}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span className={classes.thumb} />
      </button>
    </label>
  );
};

export default Toggle;
