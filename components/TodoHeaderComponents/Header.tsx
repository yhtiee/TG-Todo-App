"use client"

import {
  Box,
  Flex,
  Heading,
  Input,
  InputGroup,
  HStack,
  Switch,
} from '@chakra-ui/react';
import { IconButton } from '../ui/icon-button';
import { 
    ArrowCircleLeft2,
    Sort,
    Calendar1,
    ExportCurve,
    AddCircle,
    SearchNormal1,
    CloseCircle,
    RowHorizontal,
    RowVertical
} from 'iconsax-react'; 
import React, { useRef, useState } from 'react'; 
import { Button } from '../ui/button';

interface HeaderComponentProps {
    isLayout: string;
    setLayout: React.Dispatch<React.SetStateAction<string>>;
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setIsActiveStatus: React.Dispatch<React.SetStateAction<string | null>>;
}

const HeaderComponent = ({isLayout, setLayout, isOpen, setIsOpen, setIsActiveStatus} : HeaderComponentProps) => {

    const [value, setValue] = useState<string>("")
    const inputRef = useRef<HTMLInputElement | null>(null)
    const startElement = <SearchNormal1 size="18" color="#6C7278" variant="Outline"/>
    const endElement = value ? (<CloseCircle size="18" color="#6C7278" variant="Outline" onClick={() => {
        setValue("")
        inputRef.current?.focus()
        }}/>) : undefined

    return (
        <Box bg='#FFFFFF' borderBottom="1px" borderColor="gray.200">
            <Flex 
                align="center" 
                mb={4}
                justify="space-between"
                borderBottom='1px solid'
                borderBottomColor='#CDD6E9'
                p={4}
            >
                <HStack align="center" gap={5}>
                    <IconButton borderRadius='full' border='1px solid' borderColor='#CDD6E9' w='46px' h='46px' bg='#FFFFFF'>
                        <ArrowCircleLeft2
                            size="26"
                            color="#464B50"
                            variant="Outline"
                        />
                    </IconButton>
                    <Heading as="h1" size="3xl" fontWeight="bold" color='#1A1C1E'>
                        Afdeling Kwaliteit
                    </Heading>
                </HStack>

                <HStack>
                    <IconButton bg='#F7F7F7' border='1px solid' borderColor='#EEF1F9' borderRadius="10px">
                        <Switch.Root>
                            <Switch.HiddenInput />
                            <Switch.Control
                                // data-checked={colorMode === 'light' ? '' : undefined}
                                // bg={colorMode === 'light' ? 'teal.500' : 'gray.300'} 
                                w='34px' 
                                h='20px'
                                p="2px"
                                borderRadius="full"
                            >
                                <Switch.Thumb
                                    boxSize="16px"
                                    bg="white"
                                    shadow="sm"
                                    // transform={colorMode === 'light' ? 'translateX(16px)' : 'translateX(0)'}
                                    transition="transform 0.2s"
                                />
                            </Switch.Control>
                        </Switch.Root>
                    </IconButton>

                    <IconButton bg='#F7F7F7' border='1px solid' borderColor='#EEF1F9' borderRadius="10px">
                        <Sort size="24" color="#292D32" variant="Outline"/>
                    </IconButton>

                    <IconButton bg='#F7F7F7' border='1px solid' borderColor='#EEF1F9' borderRadius="10px">
                        <Calendar1 size="24" color="#292D32" variant="Outline"/>
                    </IconButton>

                    <Button
                        leftIcon={<ExportCurve size="24" color="#FFFFFF" variant="Outline"/>}
                        bg='#41245F'
                        color="white"
                        borderRadius="10px"
                    >
                        Export xlsx
                    </Button>

                    <Button
                        leftIcon={<AddCircle size="24" color="#FFFFFF" variant="Outline"/>}
                        bg='#75C5C1'
                        color="white"
                        borderRadius="10px"
                        onClick={() => setIsOpen(true)}
                    >
                        Add Task
                    </Button>
                </HStack>
            </Flex>

            <Flex
                align='center'
                justify='space-between'
                paddingX={5}
                w='full'
            >
                <Flex
                    bg='#E9F5F7'
                    borderRadius="6px"
                    h='60px'
                    align='center'
                    justify='space-between'
                    p={3}
                    w='full'
                >
                    <InputGroup 
                        startElement={startElement} 
                        endElement={endElement} 
                        bg='#FFFFFF' 
                        borderRadius='6px'
                        h='40px'
                        w='300px'
                    >
                        <Input
                            ref={inputRef}
                            placeholder="Seacrh for To-Do"
                            value={value}
                            onChange={(e) => {
                                setValue(e.currentTarget.value)
                            }}
                            border='none'
                        />
                    </InputGroup>

                    <HStack 
                        borderRadius="6px"
                        bg='#FFFFFF'
                        h='40px'
                        gap={3}
                        p={2}
                    >
                        <IconButton 
                            w='32px' 
                            h='28px' 
                            borderRadius='4px' 
                            bg={isLayout === "kanban"? "#75C5C1" : "#F7F7F7"}
                            onClick = {() => {
                                setIsActiveStatus(null)
                                setLayout("kanban")
                            }}
                        >
                            <RowHorizontal size="20" color={isLayout === "kanban"? "#FFFFFF" : "#7988A9"} variant="Outline"/>
                        </IconButton>
                        <IconButton 
                            w='32px' 
                            h='28px' 
                            borderRadius='4px' 
                            bg={isLayout === "table"? "#75C5C1" : "#F7F7F7"}
                            onClick = {() => {
                                setIsActiveStatus(null)
                                setLayout("table")
                            }}
                        >
                           <RowVertical size="20" color={isLayout === "table"? "#FFFFFF" : "#7988A9"} variant="Outline"/>
                        </IconButton>
                    </HStack>
                </Flex>
            </Flex>
        </Box>
    );
};

export default HeaderComponent;
