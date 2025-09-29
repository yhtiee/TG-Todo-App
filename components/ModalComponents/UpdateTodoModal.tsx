import React, { useState, useEffect } from 'react';
import {
    CloseButton,
    HStack,
    Portal,
    Input,
    Textarea,
    Flex,
    Text,
    Dialog,
    Menu,
    Avatar,
    AvatarGroup,
    InputGroup,
} from '@chakra-ui/react';
import { Button } from '../ui/button';
import { Status, Calendar1, ProfileCircle, Flag, Stickynote, TaskSquare, Grid7, TickCircle, SearchNormal1, Slash } from 'iconsax-react';
import { PriorityType, StatutsType } from '@/types/tag-types';
import { PriorityEnum, StatusEnum, TodoItem } from '@/types/todo-type';
import { assignees } from '@/constants/assignees';
import { Assignee } from '@/types/assignee-type';
import DatePicker from './DatePicker';
import { toaster, Toaster } from '../ui/toaster';

interface UpdateTodoModalProps {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    isDataUpdate: TodoItem;
}

export const priority: PriorityType[] = [
    {
        label: PriorityEnum.Urgent,
        leftIcon: <Flag size='24' color={"#FF515D"} variant='Bold' />,
        color: "#FF515D"
    },
    {
        label: PriorityEnum.Important,
        leftIcon: <Flag size='24' color={"#F6BE38"} variant='Bold' />,
        color: "#F6BE38"
    },
    {
        label: PriorityEnum.Medium,
        leftIcon: <Flag size='24' color={"#75C5C1"} variant='Bold' />,
        color: "#75C5C1"
    },
    {
        label: PriorityEnum.Low,
        leftIcon: <Flag size='24' color={"#BAC1CC"} variant='Bold' />,
        color: "#BAC1CC"
    }
]

const UpdateTodoModal = ({isOpen, setIsOpen, isDataUpdate}: UpdateTodoModalProps) => {
    const [formData, setIsFormData] = useState<TodoItem>(isDataUpdate)

    useEffect(() => {
        setIsFormData(isDataUpdate);
    }, [isDataUpdate]);

    const handleUpdateTask = () => {
        const id = "updating-task"
        try{
            if (toaster.isVisible(id)) return
            
            toaster.create({
                id: id,
                title: "Updating...",
                description: "Please wait",
                type: "loading",
            })

            if(formData.name === ""){
                toaster.update(id, {
                    title: "Error Updating Task",
                    description: "Task name is required",
                    type: "error",
                    duration: 3000,
                })
                return
            }

            if(formData.priority === ""){
                toaster.update(id, {
                    title: "Error Updating Task",
                    description: "Priority is required",
                    type: "error",
                    duration: 3000,
                })
                return
            }

            if(formData.dates === "00/00/0000"){
                toaster.update(id, {
                    title: "Error Updating Task",
                    description: "Please select a date",
                    type: "error",
                    duration: 3000,
                })
                return
            }

            if(formData.assignees.length === 0){
                toaster.update(id, {
                    title: "Error Updating Task",
                    description: "Please assign users to the task",
                    type: "error",
                    duration: 3000,
                })
                return
            }

            const retrievedTask = localStorage.getItem('tasks')

            if(retrievedTask){
                const tasks: TodoItem[] = JSON.parse(retrievedTask);
                const taskIndex = tasks.findIndex(task => task.id === formData.id);
                if (taskIndex !== -1) {
                    tasks[taskIndex] = formData;
                }
                localStorage.setItem('tasks', JSON.stringify(tasks));
            }
    
            toaster.update(id, {
                title: "Task Updated!",
                description: "Task successfully updated, you can view it on the table or kanban.",
                type: "success",
                duration: 3000,
            })
 
            setIsOpen(false);
        }catch(error){
            console.log(error)
        }
    };

    const status: StatutsType[] = [
        {
            label: StatusEnum.ToDo, 
            value: "todo",
            count: 20,
            leftIcon: <TaskSquare  size="24" color={"#CFB7E8"} variant='Bold'/>,
            selectedIcon: <TaskSquare  size="24" color={"#FFFFFF"} variant='Bold'/>,
            colour: "#F9F3FF",
            bg: "#CFB7E8"
        },
        {
            label: StatusEnum.InProgress,
            value: "inprogress",
            count: 20,
            leftIcon: <Grid7 size="24" color={"#F6BE38"} variant='Bold' radius="full"/>,
            selectedIcon: <Grid7  size="24" color={"#FFFFFF"} variant='Bold'/>,
            colour: "#FBF4E4",
            bg: "#F6BE38"
        },
        {
            label: StatusEnum.Complete,
            value: "complete",
            count: 20,
            leftIcon: <TickCircle size="24" color={"#75C5C1"} variant='Bold'/>,
            selectedIcon: <TickCircle  size="24" color={"#FFFFFF"} variant='Bold'/>,
            colour: "#E9F5F7",
            bg: "#75C5C1"
        }
    ]

  return (
    <Dialog.Root
        key="center"
        placement="center"
        motionPreset="slide-in-bottom"
        open={isOpen} 
        size={{ mdDown: "full", md: "lg" }}
    >
        <Toaster/>
        <Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
            <Dialog.Content borderRadius='20px' p={2}>    

                <Dialog.Header>
                    <Dialog.CloseTrigger>
                        <CloseButton size="md" onClick={() => setIsOpen(false)} bg='#F6F6FA' borderRadius='full'/>
                    </Dialog.CloseTrigger>
                </Dialog.Header>

                <Dialog.Body mt={4} pt={0} pb={6}>
                    <Flex direction="column" gap={4}>
                        <Input 
                            placeholder="Task Name" 
                            fontSize="3xl" 
                            fontWeight="bold" 
                            border='none'
                            outline='none'
                            color='#1A1C1E'
                            p='none'
                            value={formData.name}
                            onChange={(e) => setIsFormData({
                                ...formData,
                                name: e.target.value
                            })}
                        />

                        <HStack display='flex' align="center" p={2} gap={24}>
                            <Flex align="center" justify="center" gap={2}>
                                <Status
                                    size="24"
                                    color="#BAC1CC"
                                    variant="Outline"
                                />
                                <Text fontSize="md" fontWeight="normal" color='#464B50'>
                                    Status
                                </Text>
                            </Flex>
                            
                            <Menu.Root>
                                <Menu.Trigger asChild>
                                    <Button
                                        bg={status.find(item => item.label === formData.status)?.bg}
                                        borderRadius='6px'
                                        leftIcon={status.find(item => item.label === formData.status)?.selectedIcon}
                                        p={2}
                                    >
                                        <Text fontSize="sm" fontWeight="semibold" color={ "#FFFFFF"}>{formData.status}</Text>
                                    </Button>
                                </Menu.Trigger>
                                <Menu.Positioner>
                                    <Menu.Content w='190px' h='152px' borderRadius='10px' border='1px solid' borderColor='#CDD6E9' display='flex' flexDirection='column' justifyContent='space-between' paddingY={4}>
                                        {
                                            status?.map((item, index) => (
                                                <Menu.Item 
                                                    value={item.value} 
                                                    key={index} 
                                                    cursor='pointer'
                                                    onClick={() => setIsFormData({
                                                        ...formData,
                                                        status: item.label
                                                    })}
                                                >
                                                    {
                                                        item.leftIcon
                                                    }
                                                    <Text fontSize="sm" fontWeight="normal" flex="1" color='#464B50'>{item.label}</Text>
                                                </Menu.Item>
                                            ))
                                        }
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Menu.Root>
                        </HStack>

                        <HStack display='flex' align="center" p={2}>
                            <Flex align="center" justify="center" gap={2}>
                                <Calendar1
                                    size="24"
                                    color="#BAC1CC"
                                    variant="Outline"
                                />
                                <Text fontSize="md" fontWeight="normal" color='#464B50'>
                                    Dates
                                </Text>
                            </Flex>
                            
                            <Menu.Root>
                                <Menu.Trigger asChild cursor='pointer' ml={24}>
                                    <Text fontSize="md" fontWeight="normal" color='#BAC1CC'>{formData.dates}</Text>
                                </Menu.Trigger>
                                <Menu.Positioner>
                                    <Menu.Content borderRadius='10px' border='1px solid' borderColor='#CDD6E9' display='flex' flexDirection='column' justifyContent='space-between' paddingY={4} w='700px' mt={-2}>
                                        <DatePicker onChange={(val) => setIsFormData({
                                            ...formData,
                                            dates: val
                                        })}/>
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Menu.Root>
                        </HStack>

                        <HStack display='flex' align="center" p={2}>
                            <Flex align="center" justify="center" gap={2}>
                                <ProfileCircle
                                    size="24"
                                    color="#BAC1CC"
                                    variant="Outline"
                                />
                                <Text fontSize="md" fontWeight="normal" color='#464B50'>
                                    Assignees
                                </Text>
                            </Flex>
                            
                            <Menu.Root>
                                <Menu.Trigger asChild cursor='pointer' ml={16}>
                                    {
                                        formData?.assignees.length === 0? 
                                        <Text fontSize="md" fontWeight="normal" color='#BAC1CC'>
                                            Select Assignee
                                        </Text> 
                                        : 
                                        <AvatarGroup size="xs">
                                            {formData?.assignees?.map((item: Assignee, index: number) => (
                                                <Avatar.Root key={index}>
                                                    <Avatar.Image src={item.assigneeProfilePicture}/>
                                                </Avatar.Root>
                                            ))}
                                        </AvatarGroup>
                                    }
                                </Menu.Trigger>
                                <Menu.Positioner>
                                    <Menu.Content w='300px' h='340px' borderRadius='10px' border='1px solid' borderColor='#CDD6E9' display='flex' flexDirection='column' justifyContent='space-between' paddingY={4}>
                                        <Menu.Item 
                                            value={""} 
                                        >
                                            <InputGroup 
                                                startElement={<SearchNormal1 size="18" color="#6C7278" variant="Outline"/>}
                                                bg='#F7F7F7' 
                                                borderRadius='6px'
                                                h='40px'
                                                w='full'
                                                outline='none'
                                            >
                                                <Input
                                                    placeholder="Search"
                                                    border='none'
                                                    outline='none'
                                                />
                                            </InputGroup>
                                        </Menu.Item>

                                        {
                                            assignees?.map((item, index) => (
                                                <Menu.Item 
                                                    value={item.assigneeName} 
                                                    key={index} 
                                                    cursor='pointer'
                                                    onClick={() => {
                                                        const isSelected = formData.assignees.find(a => a.assigneeId === item.assigneeId);
                                                        const newAssignees = isSelected
                                                            ? formData.assignees.filter(a => a.assigneeId !== item.assigneeId)
                                                            : [...formData.assignees, item];
                                                        setIsFormData({
                                                            ...formData,
                                                            assignees: newAssignees,
                                                        });
                                                    }}
                                                >
                                                    <Avatar.Root>
                                                        <Avatar.Image src={item.assigneeProfilePicture}/>
                                                    </Avatar.Root>
                                                    <Text fontSize="sm" fontWeight="normal" flex="1" color='#464B50'>{item.assigneeName}</Text>
                                                </Menu.Item>
                                            ))
                                        }
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Menu.Root>
                        </HStack>

                        <HStack display='flex' align="center" p={2} gap={24}>
                            <Flex align="center" justify="center" gap={2}>
                                <Flag
                                    size="24"
                                    color="#BAC1CC"
                                    variant="Outline"
                                />
                                <Text fontSize="md" fontWeight="normal" color='#464B50'>
                                    Priority
                                </Text>
                            </Flex>
                            
                            <Menu.Root>
                                <Menu.Trigger asChild cursor='pointer'>
                                    {
                                        formData?.priority === "" ? 
                                        <Text fontSize="md" fontWeight="normal" color='#BAC1CC'>
                                            Select Priority
                                        </Text> 
                                        : 
                                        <Button
                                            bg={"#FFFFFF"}
                                            borderRadius='6px'
                                            leftIcon={priority.find(item => item.label === formData.priority)?.leftIcon}
                                            p={2}
                                        >
                                            <Text fontSize="sm" fontWeight="semibold" color={"#464B50"}>{formData.priority}</Text>
                                        </Button>
                                    }
                                </Menu.Trigger>
                                <Menu.Positioner>
                                    <Menu.Content w='190px' h='250px' borderRadius='10px' border='1px solid' borderColor='#CDD6E9' display='flex' flexDirection='column' justifyContent='space-between' paddingY={4}>
                                        {
                                            priority?.map((item, index) => (
                                                <Menu.Item 
                                                    value={item.label} 
                                                    key={index} 
                                                    cursor='pointer'
                                                    onClick={() => setIsFormData({
                                                        ...formData,
                                                        priority: item.label
                                                    })}
                                                >
                                                    {
                                                        item.leftIcon
                                                    }
                                                    <Text fontSize="sm" fontWeight="normal" flex="1" color='#464B50'>{item.label}</Text>
                                                </Menu.Item>
                                            ))
                                        }

                                        <Menu.Item
                                            value={""}
                                            borderTop='1px solid'
                                            borderTopColor='#CDD6E9'
                                            cursor='pointer'
                                            onClick={() => setIsFormData({
                                                ...formData,
                                                priority: ""
                                            })}
                                        >
                                            <Slash
                                                size="24"
                                                color="#7988A9"
                                            />
                                            <Text fontSize="sm" fontWeight="normal" flex="1" color='#464B50'>Clear</Text>
                                        </Menu.Item>
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Menu.Root>
                        </HStack>

                        <HStack display='flex' flexDirection='column' p={2} gap={2}>
                            <Flex align="center" justify="start" gap={2} w='full'>
                                <Stickynote
                                    size="24"
                                    color="#BAC1CC"
                                    variant="Outline"
                                />
                                <Text fontSize="md" fontWeight="normal" color='#464B50'>
                                    Description
                                </Text>
                            </Flex>
                            
                            <Flex w='full'>
                                <Textarea 
                                    placeholder="Write something or type / to insert commands" 
                                    size="md" 
                                    w='full'
                                    resize="vertical" 
                                    minH="120px"
                                    bg="#F7F7F7"
                                    borderColor="#EEF1F9"
                                    borderWidth="1px"
                                    borderRadius="10px"
                                    // _placeholder={{ color: useColorModeValue("gray.700", "gray.200") }} 
                                />
                            </Flex>
                        </HStack>
                    </Flex>
                </Dialog.Body>
                
                <Dialog.Footer 
                    pt={4}
                    justifyContent="flex-end"
                >
                    <HStack>
                        <Button 
                            bg='#75C5C1'
                            color='white'
                            onClick={handleUpdateTask} 
                            borderRadius="md" 
                            px={6} 
                            py={3}
                            fontSize="md"
                            w='250px'
                            h='46px'
                            display='flex'
                            justifyItems='center'
                            alignItems='center'
                        >
                            <Text w='full' textAlign='center'>Update Task</Text>
                        </Button>
                    </HStack>
                </Dialog.Footer>
                
            </Dialog.Content>
            </Dialog.Positioner>
        </Portal>
    </Dialog.Root>
  );
};

export default UpdateTodoModal;
