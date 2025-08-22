import React from "react";
import { TextProps } from "./types";
import "./styles/text.scss";

/**
 * 简化的文本组件
 */
export const Text = ({
  children,
  size = 'large',
  className = '',
  ...rest
}: TextProps) => {
  // 组合文本的类名
  const textClassName = [
    'bear-text',
    `bear-text-${size}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <span
      className={textClassName}
      {...rest}
    >
      {children}
    </span>
  );
};

// 导出大字号文本
export const LargeText = (props: Omit<TextProps, 'size'>) => (
  <Text size="large" {...props} />
);

// 导出小字号文本
export const SmallText = (props: Omit<TextProps, 'size'>) => (
  <Text size="small" {...props} />
);
