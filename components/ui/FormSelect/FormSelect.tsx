'use client';

import { useState, useRef, useEffect } from 'react';
import Icon from '../Icon/Icon';
import css from './FormSelect.module.css';

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;
  options: Option[];
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

export default function CustomSelect({
  label,
  options,
  value,
  placeholder,
  onChange,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value);
  const displayValue = selectedOption ? selectedOption.label : placeholder;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => setIsOpen(!isOpen);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className={css.selectWrapper} ref={selectRef}>
      <label className={css.label}>{label}</label>

      <div className={css.selectField} onClick={handleToggle}>
        <span className={value ? css.valueText : css.placeholderText}>{displayValue}</span>

        <Icon name={isOpen ? 'icon-chevron-up' : 'icon-chevron-down'} className={css.icon} />
      </div>

      {isOpen && (
        <ul className={css.optionsList}>
          {options.map(option => (
            <li
              key={option.value}
              className={`${css.optionItem} ${option.value === value ? css.selectedOption : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
