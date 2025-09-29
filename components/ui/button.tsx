"use client";

import { Button as ChakraButton, type ButtonProps, HStack } from "@chakra-ui/react";
import * as React from "react";

export interface CustomButtonProps extends ButtonProps {
  isNavItem?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isActive?: boolean;
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, CustomButtonProps>(
  function Button({ children, isNavItem = false, isActive = false, leftIcon, rightIcon, ...props }, ref) {
    return (
      <ChakraButton
        ref={ref}
        variant={isNavItem ? "ghost" : props.variant}
        justifyContent={isNavItem ? "flex-start" : props.justifyContent}
        fontWeight={isNavItem ? "normal" : props.fontWeight}
        fontSize={isNavItem ? "sm" : props.fontSize}
        px={isNavItem ? 2 : props.px}
        py={isNavItem ? 3 : props.py}
        {...props}
      >
        {leftIcon && <HStack as="span" me={2}>{leftIcon}</HStack>}
        <HStack as="span" flex={1}>{children}</HStack>
        {rightIcon && <HStack as="span" ms="auto">{rightIcon}</HStack>}
      </ChakraButton>
    );
  }
);
