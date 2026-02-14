import { useTheme } from '../../ThemeContext';
import styles from './Nav.module.css';

export function ThemeSelect(){

  const {theme, setTheme} = useTheme();

  return (
    <>
      <label htmlFor="theme-input">Theme: </label>
      <select name="theme" id="theme-input" className={styles['theme-input']} value={theme} onChange={e => setTheme(e.target.value)}>
        <option value="darkgreen">Darkgreen</option>
        <option value="darkred">Darkred</option>
        <option value="darkyellow">Darkyellow</option>
      </select>
    </>
  );
}
