import { getCategory } from '../../utils/categories';
import { useTheme } from '../../context/ThemeContext';

// Colored rounded square with the category's icon
const CategoryIcon = ({ category, size = 'md' }) => {
  const { isDark } = useTheme();
  const { icon: Icon, color, darkColor } = getCategory(category);
  const tint = isDark ? darkColor : color;
  const sizes = { sm: 'h-8 w-8 [&>svg]:h-4 [&>svg]:w-4', md: 'h-10 w-10 [&>svg]:h-5 [&>svg]:w-5' };

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl ${sizes[size]}`}
      // "26" hex = ~15% opacity background in the same color
      style={{ backgroundColor: `${tint}26`, color: tint }}
      aria-hidden="true"
    >
      <Icon />
    </div>
  );
};

export default CategoryIcon;
