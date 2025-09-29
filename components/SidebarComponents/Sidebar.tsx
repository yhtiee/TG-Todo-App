"use client";

import { Box, VStack, HStack, Icon, Collapsible, Text, Flex, Image } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import Link from "next/link";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import { SIDEBAR_LINKS } from "@/constants/sidebar-navigation";
import SettingsCard from "./SettingsCard";

const SideBar = () => {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  useEffect(() => {
    SIDEBAR_LINKS.forEach((item) => {
      if (item.children?.some((child) => pathname.startsWith(child.href))) {
        setOpenMenus((prev) => [...new Set([...prev, item.label])]);
      }
    });
  }, [pathname]);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label) ? prev.filter((m) => m !== label) : [...prev, label]
    );
  };

  const isParentActive = (item: (typeof SIDEBAR_LINKS)[0]) => {
    return item.children?.some((child) => pathname.startsWith(child.href)) ?? false;
  };

  const renderIcon = (icon: any) => {
    if (icon?.displayName) {
      // It's an iconsax-react icon, render it directly with size prop.
      return React.createElement(icon, { size: "32", variant: "Outline", color: "#7988A9" });
    }
    // It's a react-icons icon, use Chakra's Icon wrapper.
    return <Icon as={icon} w="18px" h="18px" />;
  };


  return (
    <Box
      bg="white"
      borderRight="1px solid"
      borderColor="gray.200"
      w="300px"
      p={4}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      gap={20}
      overflowX={"hidden"}
    >
        <Image
            src="logo.png"
            alt="Logo"
        />
        <VStack align="stretch">
            {SIDEBAR_LINKS.map((item) =>
            item.children ? (
                <Collapsible.Root key={item.label} open={openMenus.includes(item.label)}>
                <Collapsible.Trigger as={Box} onClick={() => toggleMenu(item.label)}>
                    <Button
                    isNavItem
                    isActive={isParentActive(item)}
                    leftIcon={renderIcon(item.icon)}
                    bg={"transparent"}
                    color={"#464B50"}
                    justifyContent="flex-start"
                    _hover={{
                        bg: isParentActive(item) ? "#E9F5F7"
                        : "gray.100",
                    }}
                    >
                    <HStack justify="space-between" w="full">
                        <Text fontWeight="medium" textStyle="sm" letterSpacing="tight">{item.label}</Text>
                        <Icon
                        as={
                            openMenus.includes(item.label)
                            ? FiChevronDown
                            : FiChevronRight
                        }
                        />
                    </HStack>
                    </Button>
                </Collapsible.Trigger>

                <Collapsible.Content pl={6} mt={1}>
                    <VStack align="stretch">
                    {item.children.map((child) => (
                        <Button
                            key={child.href}
                            as={Link}
                            href={child.href}
                            isNavItem
                            bg={
                                pathname === child.href ? "#E9F5F7" : "transparent"
                            }
                            color={
                                pathname === child.href ? "#75C5C1" : "#464B50"
                            }
                            _hover={{
                                bg: pathname === child.href ? "#E9F5F7" : "gray.100",
                            }}
                            isActive={pathname === child.href}
                            justifyContent="flex-start"
                            w="100%"
                            ml='3'
                        >
                            <Text fontWeight="medium" fontSize="sm" letterSpacing="tight">{child.label}</Text>
                        </Button>
                    ))}
                    </VStack>
                </Collapsible.Content>
                </Collapsible.Root>
            ) : (
                item.href &&
                <Button
                key={item.href}
                as={Link}
                href={item.href}
                isNavItem
                leftIcon={renderIcon(item.icon)}
                bg={pathname === item.href ? "#E9F5F7" : "transparent"}
                color={pathname === item.href ? "#75C5C1" : "#464B50"}
                _hover={{
                    bg: pathname === item.href ? "#E9F5F7" : "gray.100",
                }}
                isActive={pathname === item.href}
                justifyContent="flex-start"
                w="100%"
                >
                <Text fontWeight="medium" fontSize="sm" letterSpacing="tight">{item.label}</Text>
                </Button>
            )
            )}
        </VStack>
        <SettingsCard/>
    </Box>
  );
};


export default SideBar;
