import React from 'react';
import styles from './Input.module.css';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  error?: string;
  helperText?: string;
  onChange?: (value: string) => void;
}

export function Input({ label, error, helperText, onChange, className, ...rest }: InputProps) {
  return (
    <div className={styles.wrapper}>
      {label && <label className={styles.label}>{label}</label>}
      <input
        className={`${styles.input} ${error ? styles.inputError : ''} ${className ?? ''}`}
        onChange={(e) => onChange?.(e.target.value)}
        {...rest}
      />
      {error && <span className={styles.error}>{error}</span>}
      {!error && helperText && <span className={styles.helper}>{helperText}</span>}
    </div>
  );
}
