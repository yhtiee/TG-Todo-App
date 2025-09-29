import { Assignee } from '@/types/assignee-type';
import { TodoItem } from '@/types/todo-type';
import {
    Box,
    Flex,
    Text,
    Avatar,
    AvatarGroup,
} from '@chakra-ui/react';
import { 
    Flag,
    Calendar1,
    ProfileCircle
} from 'iconsax-react';
import { priority } from '../ModalComponents/CreateTodoModal';

interface KanbanCardProps {
    data: TodoItem;
    onClick?: () => void;
}

const KanbanCard = ({ data, onClick }: KanbanCardProps) => {

    // const data = {
    //     id: 4,
    //     name: 'MKV Intranet V2',
    //     date: '04/06/2024 - 16/06/2024',
    //     assignees: ['https://bit.ly/dan-abramov', 'https://bit.ly/ryan-florence'],
    //     priority: { label: 'Medium', color: '#75C5C1', iconColor: 'teal.500' },
    //     description: "",
    //     status: ""
    // }

    return (
        <Box
            bg='#FFFFFF'
            paddingX={4}
            borderRadius="10px"
            borderWidth="1px"
            w="100%" 
            h='150px'
            display='flex'
            flexDirection='column'
            justifyContent='space-evenly'
            cursor='pointer'
            onClick={onClick}
        >
            <Flex justify="space-between" align="flex-start">
                <Text 
                    fontSize="md" 
                    fontWeight="semibold" 
                    color='#464B50'
                >
                    {data.name}
                </Text>
            </Flex>

            <Flex gap={2} align="center">
                <Calendar1 size='16' color='#BAC1CC' variant='Outline' />
                <Text fontSize="sm" color="#464B50" fontWeight='normal'>
                    {data.dates}
                </Text>
            </Flex>

            <Flex justify="flex-start" align="center" gap={2}>
                <ProfileCircle size='16' color='#BAC1CC' variant='Outline' />
                <AvatarGroup size="xs">
                    {data?.assignees?.map((item: Assignee, index: number) => (
                        <Avatar.Root key={index}>
                            <Avatar.Image src={item.assigneeProfilePicture} w='20px' h='20px'/>
                        </Avatar.Root>
                    ))}
                </AvatarGroup>
            </Flex>

            <Flex gap={2} align="center">
                <Flag size='16' color={priority.find(item => item?.label === data?.priority)?.color} variant='Bold' />
                <Text fontSize="sm" color="#464B50" fontWeight='normal'>
                    {data?.priority}
                </Text>
            </Flex>
        </Box>
    );
};

export default KanbanCard;
