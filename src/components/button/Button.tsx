import React from "react";
import { ButtonProps } from "./types";
import "./styles/button.scss";

/**
 * 简化的按钮组件
 */
export const Button = ({
  children,
  buttonType = 'red',
  size = 'large',
  className = '',
  ...rest
}: ButtonProps) => {
  // 组合按钮的类名
  const buttonClassName = [
    'bear-button',
    `bear-button-${buttonType}`,
    `bear-button-${size}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={buttonClassName}
      {...rest}
    >
      {children}
    </button>
  );
};

// 导出红色按钮
export const RedButton = (props: Omit<ButtonProps, 'buttonType'>) => (
  <Button buttonType="red" {...props} />
);

// 导出蓝色按钮
export const BlueButton = (props: Omit<ButtonProps, 'buttonType'>) => (
  <Button buttonType="blue" {...props} />
);

// 导出大尺寸按钮
export const LargeButton = (props: Omit<ButtonProps, 'size'>) => (
  <Button size="large" {...props} />
);

// 导出小尺寸按钮
export const SmallButton = (props: Omit<ButtonProps, 'size'>) => (
  <Button size="small" {...props} />
);
