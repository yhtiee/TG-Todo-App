'use client'

import { StatutsType } from "@/types/tag-types"
import { Box, Flex, HStack, Text } from "@chakra-ui/react"
import { Button } from "../ui/button"
import { 
    TaskSquare,
    TickCircle,
    Grid7
} from 'iconsax-react'; 
import { useState } from "react";
import { TodoItem } from "@/types/todo-type";

export interface StatusCount {
    [key: string]: number;
}

interface StatusComponentProp {
    count: StatusCount;
    isActiveStatus: string | null;
    setIsActiveStatus: React.Dispatch<React.SetStateAction<string | null>>;
}

const StatusComponent = ({count, isActiveStatus, setIsActiveStatus} : StatusComponentProp) => {

    const status: StatutsType[] = [
        {
            label: "To Do", 
            value: "todo",
            count: count["To Do"] || 0,
            leftIcon: <TaskSquare  size="44" color={isActiveStatus === "To Do"? "#FFFFFF" : "#CFB7E8"} variant='Bold'/>,
            colour: "#F9F3FF",
            bg: "#CFB7E8"
        },
        {
            label: "In Progress",
            value: "inprogress",
            count: count["In Progress"] || 0,
            leftIcon: <Grid7 size="32" color={isActiveStatus === "In Progress"? "#FFFFFF" : "#F6BE38"} variant='Bold' radius="full"/>,
            colour: "#FBF4E4",
            bg: "#F6BE38"
        },
        {
            label: "Complete",
            value: "complete",
            count: count["Complete"] || 0,
            leftIcon: <TickCircle size="32" color={isActiveStatus === "Complete"? "#FFFFFF" : "#75C5C1"} variant='Bold'/>,
            colour: "#E9F5F7",
            bg: "#75C5C1"
        }
    ]

    return (
        <Flex
            bg='#F7F7F7'
            p={4}
            borderRadius='6px'
            gap={4}
        >
            {
                status.map((item, index) => (
                    <Button
                        key={index}
                        bg={isActiveStatus === item.label? item.bg : '#FFFFFF'}
                        borderRadius='6px'
                        leftIcon={item.leftIcon}
                        p={1}
                        onClick = {() => setIsActiveStatus(item.label)}
                    >
                        <Text fontSize="sm" fontWeight="semibold" color={isActiveStatus === item.label? "#FFFFFF" : '#464B50'}>{item.label}</Text>
                        <Box 
                            bg={item.colour}
                            w='47px'
                            h='32px'
                            borderRadius='6px'
                            display='flex'
                            justifyItems='center'
                            alignItems='center'
                            ml='9'
                        >
                            <Text fontSize="sm" fontWeight="medium" color='#464B50' w='full'>({item.count})</Text>
                        </Box>
                    </Button>
                ))
            }
        </Flex>
    )
}

export default StatusComponent