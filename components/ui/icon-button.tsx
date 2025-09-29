"use client"

import { IconButton  as ChakraIconButton , type ButtonProps } from "@chakra-ui/react"
import * as React from "react"

export const IconButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function IconButton({ children, ...props }, ref) {
    return (
      <ChakraIconButton ref={ref} {...props}>
        {children}
      </ChakraIconButton>
    )
  },
)