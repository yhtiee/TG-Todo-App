"use client"

import { topNavCustomIcons } from '@/constants/top-nav';
import {
  Flex,
  HStack,
  Image,
  Input, 
  InputGroup,
  Text
} from '@chakra-ui/react';
import { 
    SearchNormal1,
    CloseCircle,
    Link21,
    Notification,
    ArrowDown2
} from 'iconsax-react'; 
import React, { useRef, useState } from 'react'; 
import { IconButton } from '../ui/icon-button';
import { tags } from '@/constants/tags';
import { Button } from '../ui/button';
import AvatarComponent from '../ui/avatar';

const TopNav = () => {
    const [value, setValue] = useState("M91")
    const inputRef = useRef<HTMLInputElement | null>(null)
    const startElement = <SearchNormal1 size="18" color="#6C7278" variant="Outline"/>
    const endElement = value ? (<CloseCircle size="18" color="#6C7278" variant="Outline" onClick={() => {
        setValue("")
        inputRef.current?.focus()
      }}/>) : undefined

    return (
        <Flex
            as="nav"
            align="center"
            justify="space-between"
            paddingX={7}
            bg='#FFFFFF'
            zIndex={100}
            position="sticky"
            top={0}
            width="100%"
            height="64px"
        >
            <Flex align="center">
                <InputGroup 
                    startElement={startElement} 
                    endElement={endElement} 
                    bg='#F7F7F7' 
                    border='1px solid' 
                    borderColor='#CDD6E9' 
                    borderRadius='10px'
                    h='46px'
                >
                    <Input
                        ref={inputRef}
                        placeholder="Seacrh"
                        value={value}
                        onChange={(e) => {
                            setValue(e.currentTarget.value)
                        }}
                        border='none'
                    />
                </InputGroup>
            </Flex>

            <Flex align="center" gap={{ base: 1, "2xl": 4 }}>
                {
                    topNavCustomIcons.map((image, index) => (
                        <IconButton key={index} bg='#FFFFFF' border='1px solid' borderColor='#EEF1F9'>
                            <Image
                                src={image.src}
                                alt={image.src}
                                w={image.w}
                                h={image.h}
                            />
                        </IconButton>
                    ))
                }
            </Flex>
        
            <Flex align="center" gap={{ base: 1, "2xl": 4 }}>
                {
                    tags.map((tag, index) => (
                        <Button key={index} bg={tag.color} borderRadius="10px">
                            {tag.label}
                        </Button>
                    ))
                }
                                
                <IconButton bg='#F7F7F7' border='1px solid' borderColor='#EEF1F9' borderRadius="10px">
                    <Link21
                        size="24"
                        color="#464B50"
                        variant="Outline"
                    />
                </IconButton>
            </Flex>

            <Flex align="center" gap={{ base: 1, "2xl": 4 }}>
                <IconButton bg='#F7F7F7' border='1px solid' borderColor='#EEF1F9' borderRadius="full">
                    <Notification
                        size="24"
                        color="#464B50"
                        variant="Outline"
                    />
                </IconButton>

                <Flex 
                    align="center"
                    cursor="pointer"
                    as="button"
                    bg="#F7F7F7" 
                    borderRadius="full" 
                    p="1" 
                    gap={2}
                >
                    <AvatarComponent src="profile-avatar.jpg"/>
                    <Text fontWeight="semibold" fontSize="sm">Hi Paul</Text>
                    <ArrowDown2
                        size="14"
                        color="#6C7278"
                        variant="Bold"
                    />
                </Flex>
            </Flex>
        </Flex>
    );
}

export default TopNav;