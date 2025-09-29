import {
  Table,
  HStack,
  Avatar,
  AvatarGroup,
  Text,
  Flex,
  Box,
  IconButton,
  NativeSelect, 
  VStack,
  Spinner
} from '@chakra-ui/react';
import { 
    Flag,
} from 'iconsax-react';
import { FiMoreHorizontal, FiChevronsLeft, FiChevronLeft, FiChevronRight, FiChevronsRight } from 'react-icons/fi';
import { Button } from '../ui/button';
import { tableData } from '@/constants/data';
import { TodoItem } from '@/types/todo-type';
import { Assignee } from '@/types/assignee-type';
import { priority } from '../ModalComponents/CreateTodoModal';

interface TableCompoentProp {
    isRetrievedTasks: TodoItem[];
    isLoading: boolean;
    setIsDataUpdate: React.Dispatch<React.SetStateAction<TodoItem | null>>;
    setIsUpdateOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const TableComponent = ({isRetrievedTasks, isLoading, setIsDataUpdate, setIsUpdateOpen} : TableCompoentProp) => {

  const paginationArray: any[] = [1, 2, 3, 4, 5, <FiMoreHorizontal />, 100]

  console.log(isRetrievedTasks, "All tasksss", isLoading)

  return (
    <Box borderRadius="lg" border='1px solid' borderColor='#CDD6E9' h='650px' display={'flex'} flexDirection={'column'} justifyContent={'space-between'}>
        <Box flex="1" overflow="auto">
            <Table.Root overflowX='auto' w={{base: "1300px", "2xl": "full"}}>
                <Table.Header
                    position="sticky" 
                    top={0} 
                    zIndex={1}
                    bg='#F7F7F7'
                >
                <Table.Row bg='#F7F7F7' h='72px' borderColor='#CDD6E9'>
                    <Table.ColumnHeader w='350px'>Name</Table.ColumnHeader>
                    <Table.ColumnHeader borderLeft='1px solid' borderLeftColor='#CDD6E9' w='350px'>Date</Table.ColumnHeader>
                    <Table.ColumnHeader borderLeft='1px solid' borderLeftColor='#CDD6E9' w='250px'>Assignee</Table.ColumnHeader>
                    <Table.ColumnHeader borderLeft='1px solid' borderLeftColor='#CDD6E9' w='150px'>Priority</Table.ColumnHeader>
                    <Table.ColumnHeader textAlign="end" w='150px'></Table.ColumnHeader>
                </Table.Row>
                </Table.Header>

                <Table.Body>
                    {isRetrievedTasks?.length > 0 ? isRetrievedTasks?.map((row, index) => (
                        <Table.Row key={index}>
                        <Table.Cell>
                            <Text fontSize="sm" fontWeight="semibold" color='#464B50'> {row.name}</Text>
                        </Table.Cell>
                        <Table.Cell>
                            <Text fontSize="sm" fontWeight="medium" color='#464B50'>{row.dates}</Text>
                        </Table.Cell>
                        <Table.Cell>
                            <HStack>
                                <AvatarGroup size="xs">
                                    {row?.assignees?.map((item: Assignee, index: number) => (
                                        <Avatar.Root key={index}>
                                            <Avatar.Image src={item.assigneeProfilePicture} w='20px' h='20px'/>
                                        </Avatar.Root>
                                    ))}
                                </AvatarGroup>
                                {row?.assignees?.length > 2 && (
                                    <Text ml={1} fontSize="xs" color="gray.500">
                                    +{row?.assignees?.length - 2}
                                    </Text>
                                )}
                            </HStack>
                        </Table.Cell>
                        <Table.Cell>
                            <HStack gap={2}>
                                <Flag size="18" color={priority.find(item => item.label === row.priority)?.color} variant="Bold"/>
                                <Text fontSize="sm" fontWeight="normal" color='#464B50'>{row.priority}</Text>
                            </HStack>
                        </Table.Cell>
                        <Table.Cell textAlign="end">
                            <IconButton 
                                aria-label="More options" 
                                variant="subtle"
                                w="40px"
                                h="30px"
                                color="#6C7278"
                                onClick = {() => {
                                    setIsDataUpdate(row)
                                    setIsUpdateOpen(true)
                                }}
                            >
                                <FiMoreHorizontal />
                            </IconButton>
                        </Table.Cell>
                        </Table.Row>
                    )) :
                    isLoading ? (
                        <Table.Row>
                            <Table.Cell colSpan={5} textAlign="center" py={220}>
                                <VStack colorPalette="teal">
                                    <Spinner color="colorPalette.600" />
                                    <Text color="colorPalette.600">Loading...</Text>
                                </VStack>
                            </Table.Cell>
                        </Table.Row>
                    ) :
                    (
                        <Table.Row>
                            <Table.Cell colSpan={5} textAlign="center" py={220}>
                                <Text color="#464B50">No data to view</Text>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table.Root>
        </Box>

        <Flex 
            align="center" 
            justify="space-between"             
            bg='#FFFFFF'
            p={4}
            h='80px'
            border='1px solid'
            borderColor='#CDD6E9'
            borderBottomRadius="10px"
        >
        <HStack bg='#F7F7F7' borderRadius='20px' p={6} h='40px' gap={2}>
            <FiChevronsLeft cursor="pointer" aria-label='First Page'/>
            <FiChevronLeft cursor="pointer" aria-label='Previous Page'/>
            {
                paginationArray.map((item, index) => (
                <Button
                    key={index}
                    variant="solid"
                    borderRadius='full'
                    bg={item === 1? "#75C5C1" : "white"}
                    color={item === 1? "white" : "#75C5C1"}
                    border='1px solid'
                    borderColor='#75C5C1'
                    size='sm'
                >
                    {item}
                </Button>
                ))
            }
            <FiChevronRight cursor="pointer" aria-label='Next Page'/>
            <FiChevronsRight cursor="pointer" aria-label='Last Page'/>
        </HStack>

        <HStack>
            <Text fontSize="sm" color="gray.600">
                Rows Per Page:
            </Text>
            <NativeSelect.Root size="sm" width="86px" border='1px solid' borderColor='#75C5C1' h='40px' borderRadius='20px' bg='#F7F7F7'>
                <NativeSelect.Field defaultValue="10" border='none' outline='none'>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="40">40</option>
                    <option value="60">60</option>
                </NativeSelect.Field>
                <NativeSelect.Indicator />
            </NativeSelect.Root>
        </HStack>
      </Flex>
    </Box>
  );
};

export default TableComponent;