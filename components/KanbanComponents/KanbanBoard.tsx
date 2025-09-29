"use client"

import { Flex, HStack, Text, Box } from "@chakra-ui/react"
import { Add, TaskSquare, Grid7, TickCircle } from "iconsax-react"
import { Button } from "../ui/button"
import { IconButton } from "../ui/icon-button"
import KanbanCard from "./KanbanCard"
import { StatusCount } from "../TableComponents/StatusTab"
import { TodoItem } from "@/types/todo-type"

interface CreateTodoModalProps {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    count: StatusCount;
    isRetrievedTasks: TodoItem[];
    setIsUpdateOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setIsDataUpdate: React.Dispatch<React.SetStateAction<TodoItem | null>>;
}

const KanbanBoardComponent = ({isOpen, setIsOpen, count, isRetrievedTasks, setIsUpdateOpen, setIsDataUpdate}: CreateTodoModalProps) => {
    return (
        <Flex
            width="100%"
            wrap="nowrap" 
            gap={4} 
            align="flex-start" 
            overflow='auto'
        >
            {/* Todo Vertical */}
            <Flex
                flex="1 1 300px" 
                minW={{ base: "300px", md: "340px", "2xl": "400px" }}
                direction="column" 
                bg='#F7F7F7'
                borderRadius='6px'
                h='538px'
                overflowY='auto'
            >
                <HStack
                    justify='space-between'
                    borderTopRadius='6px'
                    bg='#F9F3FF'
                    h='45px'
                    p={4}
                    position='sticky'
                    top={0}
                    zIndex={1}
                >
                    <Flex
                        gap={4}
                    >
                        <Button
                            h='30px'
                            bg='#FFFFFF'
                            leftIcon={<TaskSquare  size="24" color={"#CFB7E8"} variant='Bold'/>}
                            p={2}
                        >
                            <Text color='#464B50' fontSize='sm' fontWeight='semibold'>To Do</Text>
                        </Button>
                        <Box
                            h='30px'
                            w='30px'
                            display='flex'
                            justifyItems='center'
                            alignItems='center'
                            bg='#FFFFFF'
                            borderRadius='6px'
                        >
                            <Text color='#464B50' fontSize='sm' fontWeight='semibold' w='full' textAlign='center'>({count["To Do"] || 0})</Text>
                        </Box>
                    </Flex>
                    <IconButton
                        bg='#FFFFFF'
                        h='30px'
                        w='30px'
                        borderRadius='6px'
                        onClick={() => setIsOpen(true)}
                    >
                        <Add size="32" color="#292D32" variant="Outline"/>
                    </IconButton>
                </HStack>

                {/* Cards */}
                <Flex
                    display='flex'
                    flexDirection='column'
                    p={2}
                    gap={2}
                >
                    {
                       isRetrievedTasks.filter((item: TodoItem) => item.status === "To Do").length > 0 && isRetrievedTasks.filter((item: TodoItem) => item.status === "To Do").map((item, index) => (
                            <KanbanCard key={index} data={item} onClick={() => {
                                setIsDataUpdate(item)
                                setIsUpdateOpen(true)
                            }}/>
                        ))
                    }
                    
                    <HStack
                        h='40px'
                        borderRadius='6px'
                        bg='#FFFFFF'
                        p={2}
                        cursor='pointer'
                        onClick={() => setIsOpen(true)}
                    >
                        <Add size="24" color="#292D32" variant="Outline"/>
                        <Text color='#464B50' fontSize='sm' fontWeight='semibold' textAlign='center' w='61px'>Add Task</Text>
                    </HStack>
                </Flex>

            </Flex>

            {/* In progress Vertical */}
            <Flex
                flex="1 1 300px" 
                minW={{ base: "300px", md: "340px", "2xl": "400px" }}
                direction="column" 
                bg='#F7F7F7'
                borderRadius='6px'
                h='538px'
                overflowY='auto'
            >
                <HStack
                    justify='space-between'
                    borderTopRadius='6px'
                    bg='#FBF4E4'
                    h='45px'
                    p={4}
                    position='sticky'
                    top={0}
                    zIndex={1}
                >
                    <Flex
                        gap={4}
                    >
                        <Button
                            h='30px'
                            bg='#FFFFFF'
                            leftIcon={<Grid7  size="24" color={"#F6BE38"} variant='Bold'/>}
                            p={2}
                        >
                            <Text color='#464B50' fontSize='sm' fontWeight='semibold'>In Progress</Text>
                        </Button>
                        <Box
                            h='30px'
                            w='30px'
                            display='flex'
                            justifyItems='center'
                            alignItems='center'
                            bg='#FFFFFF'
                            borderRadius='6px'
                        >
                            <Text color='#464B50' fontSize='sm' fontWeight='semibold' w='full' textAlign='center'>{count["In Progress"] || 0}</Text>
                        </Box>
                    </Flex>
                    <IconButton
                        bg='#FFFFFF'
                        h='30px'
                        w='30px'
                        borderRadius='6px'
                        onClick={() => setIsOpen(true)}
                    >
                        <Add size="32" color="#292D32" variant="Outline"/>
                    </IconButton>
                </HStack>

                {/* Cards */}
                <Flex
                    display='flex'
                    flexDirection='column'
                    p={2}
                    gap={2}
                >
                    {
                       isRetrievedTasks.filter((item: TodoItem) => item.status === "In Progress").length > 0 && isRetrievedTasks.filter((item: TodoItem) => item.status === "In Progress").map((item, index) => (
                            <KanbanCard key={index} data={item} onClick={() => {
                                setIsDataUpdate(item)
                                setIsUpdateOpen(true)
                            }}/>
                        ))
                    }
                    
                    <HStack
                        h='40px'
                        borderRadius='6px'
                        bg='#FFFFFF'
                        p={2}
                        cursor='pointer'
                        onClick={() => setIsOpen(true)}
                    >
                        <Add size="24" color="#292D32" variant="Outline"/>
                        <Text color='#464B50' fontSize='sm' fontWeight='semibold' textAlign='center' w='61px'>Add Task</Text>
                    </HStack>
                </Flex>
            </Flex>

            {/* Complete Vertical */}
            <Flex
                flex="1 1 300px" 
                minW={{ base: "300px", md: "340px", "2xl": "400px" }}
                direction="column" 
                bg='#F7F7F7'
                borderRadius='6px'
                h='538px'
                overflowY='auto'
            >
                <HStack
                    justify='space-between'
                    borderTopRadius='6px'
                    bg='#E9F5F7'
                    h='45px'
                    p={4}
                    position='sticky'
                    top={0}
                    zIndex={1}
                >
                    <Flex
                        gap={4}
                    >
                        <Button
                            h='30px'
                            bg='#FFFFFF'
                            leftIcon={<TickCircle  size="24" color={"#75C5C1"} variant='Bold'/>}
                            p={2}
                        >
                            <Text color='#464B50' fontSize='sm' fontWeight='semibold'>Complete</Text>
                        </Button>
                        <Box
                            h='30px'
                            w='30px'
                            display='flex'
                            justifyItems='center'
                            alignItems='center'
                            bg='#FFFFFF'
                            borderRadius='6px'
                        >
                            <Text color='#464B50' fontSize='sm' fontWeight='semibold' w='full' textAlign='center'>{count["Complete"] || 0}</Text>
                        </Box>
                    </Flex>
                    <IconButton
                        bg='#FFFFFF'
                        h='30px'
                        w='30px'
                        borderRadius='6px'
                        onClick={() => setIsOpen(true)}
                    >
                        <Add size="32" color="#292D32" variant="Outline"/>
                    </IconButton>
                </HStack>

                {/* Cards */}
                <Flex
                    display='flex'
                    flexDirection='column'
                    p={2}
                    gap={2}
                >
                    {
                       isRetrievedTasks.filter((item: TodoItem) => item.status === "Complete").length > 0 && isRetrievedTasks.filter((item: TodoItem) => item.status === "Complete").map((item, index) => (
                            <KanbanCard key={index} data={item} onClick={() => {
                                setIsDataUpdate(item)
                                setIsUpdateOpen(true)
                            }}/>
                        ))
                    }
                    
                    <HStack
                        h='40px'
                        borderRadius='6px'
                        bg='#FFFFFF'
                        p={2}
                        cursor='pointer'
                        onClick={() => setIsOpen(true)}
                    >
                        <Add size="24" color="#292D32" variant="Outline"/>
                        <Text color='#464B50' fontSize='sm' fontWeight='semibold' textAlign='center' w='61px'>Add Task</Text>
                    </HStack>
                </Flex>
            </Flex>
        </Flex>
    )
}

export default KanbanBoardComponent