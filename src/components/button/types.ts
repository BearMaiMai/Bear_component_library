import type { ReactNode, ButtonHTMLAttributes } from "react";

// 按钮大小类型
export type ButtonSize = 'small' | 'large';

// 按钮类型
export type ButtonType = 'red' | 'blue';

// 按钮属性接口
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  children?: ReactNode;
  buttonType?: ButtonType;
  size?: ButtonSize;
  className?: string;
}
