const darkLogoUrl = '/byral-mark-dark.png';
const lightLogoUrl = '/byral-mark-light.png';
import { useTheme } from '../../lib/theme';

interface ByralMarkProps {
  className?: string;
  size?: number;
}

export function ByralMark({ className = '', size = 22 }: ByralMarkProps) {
  const { isDark } = useTheme();

  return (
    <img
      src={isDark ? darkLogoUrl : lightLogoUrl}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      loading="eager"
      fetchPriority="auto"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
