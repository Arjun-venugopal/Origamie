import React from 'react';
import {
  Megaphone,
  Search,
  Infinity as InfinityIcon,
  MousePointer2,
  PenTool,
  Video,
  Globe,
  Smartphone,
  Film,
  Target,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { ServiceIconKey, ValueIconKey } from '@/types';

interface ServiceIconProps {
  iconKey: ServiceIconKey;
  size?: number;
  strokeWidth?: number;
}

export function ServiceIcon({ iconKey, size = 32, strokeWidth = 1.5 }: ServiceIconProps) {
  switch (iconKey) {
    case 'megaphone':
      return <Megaphone size={size} strokeWidth={strokeWidth} />;
    case 'search':
      return <Search size={size} strokeWidth={strokeWidth} />;
    case 'infinity':
      return <InfinityIcon size={size} strokeWidth={strokeWidth} />;
    case 'mouse-pointer':
      return <MousePointer2 size={size} strokeWidth={strokeWidth} />;
    case 'pen-tool':
      return <PenTool size={size} strokeWidth={strokeWidth} />;
    case 'video':
      return <Video size={size} strokeWidth={strokeWidth} />;
    case 'globe':
      return <Globe size={size} strokeWidth={strokeWidth} />;
    case 'smartphone':
      return <Smartphone size={size} strokeWidth={strokeWidth} />;
    case 'film':
      return <Film size={size} strokeWidth={strokeWidth} />;
  }
}

interface ValueIconProps {
  iconKey: ValueIconKey;
  size?: number;
  strokeWidth?: number;
}

export function ValueIcon({ iconKey, size = 32, strokeWidth = 1.5 }: ValueIconProps) {
  switch (iconKey) {
    case 'pen-tool':
      return <PenTool size={size} strokeWidth={strokeWidth} />;
    case 'target':
      return <Target size={size} strokeWidth={strokeWidth} />;
    case 'shield-check':
      return <ShieldCheck size={size} strokeWidth={strokeWidth} />;
    case 'zap':
      return <Zap size={size} strokeWidth={strokeWidth} />;
  }
}
