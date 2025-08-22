import React, { ReactNode, HTMLAttributes } from "react";

// 文本大小类型
export type TextSize = 'small' | 'large';

// 文本属性接口
export interface TextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'type'> {
  children?: ReactNode;
  size?: TextSize;
  className?: string;
}
