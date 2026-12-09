import { useContext } from 'react';
import { LanguageContext } from '../context/languageObject';

export const useLanguage = () => useContext(LanguageContext);
