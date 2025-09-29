"use client"

import HeaderComponent from "@/components/TodoHeaderComponents/Header"
import { Box } from "@chakra-ui/react"
import { useState, useEffect} from "react"
import TableComponent from "../TableComponents/Table"
import StatusComponent from "../TableComponents/StatusTab"
import KanbanBoardComponent from "../KanbanComponents/KanbanBoard"
import CreateTodoModal from "../ModalComponents/CreateTodoModal"
import { TodoItem } from "@/types/todo-type"
import UpdateTodoModal from "../ModalComponents/UpdateTodoModal"

interface StatusCount {
    [key: string]: number;
}

const TodoComponent = () => {
    const [isLayout, setLayout] = useState<string>("table")
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isUpdateOpen, setIsUpdateOpen] = useState<boolean>(false);
    const [isDataUpdate, setIsDataUpdate] = useState<TodoItem | null>(null);
    const [isRetrievedTasks, setIsRetrivedTasks] = useState<TodoItem[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [count, setCount] = useState<{
        "To Do": number,
        "In Progress": number,
        "Complete": number
    }>({
        "To Do": 0,
        "In Progress": 0,
        "Complete": 0
    })
    const [isActiveStatus, setIsActiveStatus] = useState<string | null>(null)

    const fetchTodos = () => {
        try{
            setIsLoading(true)

            setTimeout(() => {
                const retrievedTask = localStorage.getItem('tasks')
                if(retrievedTask){
                    const tasks = JSON.parse(retrievedTask)

                    // Get data count by status
                    const statusCounts = tasks.reduce((accumulator: StatusCount, item: TodoItem) => {
                        const status = item.status;
                        
                        if (status in accumulator) {
                            accumulator[status]++;
                        }
                        
                        return accumulator;
                    }, {
                        "To Do": 0,
                        "In Progress": 0,
                        "Complete": 0,
                    })
                    setCount(statusCounts);

                    if(isActiveStatus !== null){
                        setIsRetrivedTasks(tasks.filter((item: TodoItem) => item.status === isActiveStatus))
                    } else {
                        setIsRetrivedTasks(tasks)
                    }
                }else{
                    setIsRetrivedTasks([])
                }
                setIsLoading(false)
            }, 1000)
        }catch(error){
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchTodos()
    }, [isOpen, isUpdateOpen, isActiveStatus])
    
    return (
        <Box 
            borderRadius="10px"
            display="flex"
            flexDirection="column"
            justifyContent="space-between"
        > 
            <HeaderComponent isLayout={isLayout} setLayout={setLayout} isOpen={isOpen} setIsOpen={setIsOpen} setIsActiveStatus={setIsActiveStatus}/>
            {
                isLayout === "table" && 
                <Box
                    p={5}
                    display='flex'
                    flexDirection='column'
                    gap={2}
                >
                    <StatusComponent count={count} setIsActiveStatus={setIsActiveStatus} isActiveStatus={isActiveStatus}/>
                    <TableComponent isRetrievedTasks={isRetrievedTasks} isLoading={isLoading} setIsDataUpdate={setIsDataUpdate} setIsUpdateOpen={setIsUpdateOpen}/>
                </Box>
            }
            {
                isLayout === "kanban" && 
                <Box
                    p={5}
                >
                    <KanbanBoardComponent isOpen={isOpen} setIsOpen={setIsOpen} isRetrievedTasks={isRetrievedTasks} count={count} setIsDataUpdate={setIsDataUpdate} setIsUpdateOpen={setIsUpdateOpen}/>
                </Box>
            }
            <CreateTodoModal isOpen={isOpen} setIsOpen={setIsOpen}/>
            {isDataUpdate && <UpdateTodoModal isOpen={isUpdateOpen} setIsOpen={setIsUpdateOpen} isDataUpdate={isDataUpdate}/>}
        </Box>
    )
}

export default TodoComponent