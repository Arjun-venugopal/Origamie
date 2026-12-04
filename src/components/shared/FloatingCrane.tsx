import React from 'react';
import Image from 'next/image';
import styles from './FloatingCrane.module.css';

interface FloatingCraneProps {
  style?: React.CSSProperties;
  delay?: number;
  scale?: number;
}

export default function FloatingCrane({ style, delay = 0, scale = 1 }: FloatingCraneProps) {
  return (
    <div
      className={styles.craneWrapper}
      style={{
        ...style,
        animationDelay: `${delay}s`,
      }}
      aria-hidden="true"
    >
      <Image
        src="/logos/crane-logo.png"
        alt=""
        width={100}
        height={100}
        style={{
          width: `calc(clamp(30px, 8vw, 100px) * ${scale})`,
          height: 'auto',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
