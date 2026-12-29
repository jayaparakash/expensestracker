import {
  MdRestaurant,
  MdFlight,
  MdShoppingBag,
  MdReceiptLong,
  MdFavorite,
  MdMovie,
  MdWork,
  MdCategory,
} from 'react-icons/md';

// Each category has a fixed icon and color (light + dark step) so it looks the same everywhere.
// Colors come from a colorblind-checked categorical palette.
export const CATEGORIES = [
  { name: 'Food', icon: MdRestaurant, color: '#eb6834', darkColor: '#d95926' },
  { name: 'Travel', icon: MdFlight, color: '#2a78d6', darkColor: '#3987e5' },
  { name: 'Shopping', icon: MdShoppingBag, color: '#e87ba4', darkColor: '#d55181' },
  { name: 'Bills', icon: MdReceiptLong, color: '#eda100', darkColor: '#c98500' },
  { name: 'Health', icon: MdFavorite, color: '#1baf7a', darkColor: '#199e70' },
  { name: 'Entertainment', icon: MdMovie, color: '#6250d6', darkColor: '#9085e9' },
  { name: 'Salary', icon: MdWork, color: '#008300', darkColor: '#008300' },
  { name: 'Other', icon: MdCategory, color: '#e34948', darkColor: '#e66767' },
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);

export const getCategory = (name) =>
  CATEGORIES.find((c) => c.name === name) || CATEGORIES[CATEGORIES.length - 1];

// Income / expense colors used by charts (validated as a pair in both themes)
export const TYPE_COLORS = {
  light: { income: '#059669', expense: '#f43f5e' },
  dark: { income: '#059669', expense: '#e11d48' },
};
