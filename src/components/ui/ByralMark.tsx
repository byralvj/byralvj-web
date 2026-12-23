import darkLogoUrl from '../../../logo-byral.svg?url';
import lightLogoUrl from '../../../logo-byral-light.svg?url';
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
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
