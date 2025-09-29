"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Flex,
  Text,
  Button,
  Grid,
  GridItem,
  Select,
  Input,
  VStack,
  HStack,
  InputGroup,
  Menu,
//   useOutsideClick,
} from "@chakra-ui/react";
import { ArrowCircleLeft, ArrowCircleRight, Calendar1 } from "iconsax-react";
import { IconButton } from "../ui/icon-button";
import { FiChevronLeft } from "react-icons/fi";
// import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";

interface DateTimePickerProps {
  value?: string | Date;
  onChange?: (value: string) => void;
};

type CalendarCell = {
  date: Date;
  currentMonth: boolean;
};

const DatePicker = ({ value, onChange }:  DateTimePickerProps) => {
    const pad = (n: number): string => String(n).padStart(2, "0");

    const [viewDate, setViewDate] = useState<Date>(() => {
        const d = value ? new Date(value) : new Date();
        return new Date(d.getFullYear(), d.getMonth(), 1);
    });

    const [selectedDate, setSelectedDate] = useState<Date>(() => {
        const d = value ? new Date(value) : new Date();
        return new Date(d.getFullYear(), d.getMonth(), d.getDate());
    });

    const [time, setTime] = useState<string>(() => {
        if (value) {
        const d = new Date(value);
        return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
        }
        return "00:00";
    });

    const ref = useRef<HTMLDivElement>(null);

    const timeSlots = useMemo<string[]>(() => {
        const slots: string[] = [];
        for (let h = 0; h < 24; h++) {
        for (let m = 0; m < 60; m += 30) {
            slots.push(`${pad(h)}:${pad(m)}`);
        }
        }
        return slots;
    }, []);

    const daysInMonth = (year: number, month: number): number =>
        new Date(year, month + 1, 0).getDate();

    const monthGrid = useMemo<CalendarCell[][]>(() => {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const firstWeekDay = (firstDay.getDay() + 6) % 7;
        const totalDays = daysInMonth(year, month);

        const cells: CalendarCell[] = [];

        const prevMonthDays = firstWeekDay;
        const prevMonthLastDate = new Date(year, month, 0).getDate();
        for (let i = prevMonthDays - 1; i >= 0; i--) {
        cells.push({ date: new Date(year, month - 1, prevMonthLastDate - i), currentMonth: false });
        }

        for (let d = 1; d <= totalDays; d++) {
        cells.push({ date: new Date(year, month, d), currentMonth: true });
        }

        while (cells.length % 7 !== 0) {
        const nextDay = cells.length - (prevMonthDays + totalDays) + 1;
        cells.push({ date: new Date(year, month + 1, nextDay), currentMonth: false });
        }

        const weeks: CalendarCell[][] = [];
        for (let i = 0; i < cells.length; i += 7) {
        weeks.push(cells.slice(i, i + 7));
        }

        return weeks;
    }, [viewDate]);

    const today = useMemo<Date>(() => {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }, []);

    const addDays = (date: Date, n: number): Date => {
        const d = new Date(date);
        d.setDate(d.getDate() + n);
        return new Date(d.getFullYear(), d.getMonth(), d.getDate());
    };

    const nextMonday = (from = new Date()): Date => {
        const d = new Date(from);
        const day = (d.getDay() + 6) % 7;
        const daysUntilNextMon = (7 - day) % 7 || 7;
        return addDays(d, daysUntilNextMon);
    };

    const nextSaturday = (from = new Date()): Date => {
        const d = new Date(from);
        const day = (d.getDay() + 6) % 7;
        const delta = (5 - day + 7) % 7 || 7;
        return addDays(d, delta);
    };

    const setByQuick = (key: string): void => {
        let chosen: Date;
        switch (key) {
        case "today":
            chosen = today;
            break;
        case "tomorrow":
            chosen = addDays(today, 1);
            break;
        case "thisWeekend":
            chosen = nextSaturday();
            break;
        case "nextWeek":
            chosen = nextMonday(addDays(today, 7));
            break;
        case "nextWeekend":
            chosen = nextSaturday(addDays(today, 7));
            break;
        case "2week":
            chosen = addDays(today, 14);
            break;
        case "4week":
            chosen = addDays(today, 28);
            break;
        default:
            chosen = today;
        }

        setSelectedDate(chosen);
        setViewDate(new Date(chosen.getFullYear(), chosen.getMonth(), 1));
        emitChange(chosen, time);
    };

    const onSelectDay = (dateObj: Date): void => {
        setSelectedDate(new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()));
        emitChange(dateObj, time);
    };

    const formatDateTime = (d: Date): string =>
        `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} - ${pad(d.getHours())}:${pad(
        d.getMinutes()
        )}`;

    const emitChange = (dateObj: Date, timeStr: string): void => {
        const [hh, mm] = timeStr.split(":").map((x) => parseInt(x, 10));
        const combined = new Date(
        dateObj.getFullYear(),
        dateObj.getMonth(),
        dateObj.getDate(),
        hh,
        mm
        );
        const formatted = formatDateTime(combined);
        onChange?.(formatted);
    };

    const onTimeChange = (value: string): void => {
        const t = value;
        setTime(t);
        emitChange(selectedDate, t);
    };

    const goPrevMonth = (): void =>
        setViewDate((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1));
    const goNextMonth = (): void =>
        setViewDate((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1));

    useEffect(() => {
        if (!value) return;
        const d = new Date(value);
        if (!isNaN(d.getTime())) {
        setSelectedDate(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
        setViewDate(new Date(d.getFullYear(), d.getMonth(), 1));
        setTime(`${pad(d.getHours())}:${pad(d.getMinutes())}`);
        }
    }, [value]);

    const formatDateInput = (d: Date): string =>
        `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;

    return (
        <Box ref={ref} w="full" maxW="720px" bg="white">
            <Flex gap={4}>
                <Box w="40%" bg="#F7F7F7" p={4} borderRadius="md">
                <VStack align="stretch">
                    {[
                    { label: "Today", key: "today" },
                    { label: "Tomorrow", key: "tomorrow" },
                    { label: "This Weekend", key: "thisWeekend" },
                    { label: "Next Week", key: "nextWeek" },
                    { label: "Next Weekend", key: "nextWeekend" },
                    { label: "2 Week", key: "2week" },
                    { label: "4 Week", key: "4week" },
                    ].map((opt) => (
                    <Button key={opt.key} borderRadius='6px' border='none' justifyContent="space-between" variant="outline" h='42px' bg='#FFFFFF' onClick={() => setByQuick(opt.key)}>
                        <Text>{opt.label}</Text>
                    </Button>
                    ))}
                </VStack>
                </Box>

                <Box flex="1" borderRadius="md" display='flex' flexDirection='column' justifyContent='space-between'>
                    <HStack mb={3} display='flex' justifyContent ='space-between' w='full' bg='#F7F7F7' p={1} borderRadius='10px'>
                        <InputGroup 
                            startElement={<Calendar1 size="18" color="#7988A9" variant="Outline"/>}
                            bg='#F7F7F7' 
                            borderRadius='6px'
                            h='42px'
                            w='full'
                            outline='none'
                        >
                            <Input 
                                bg='#FFFFFF' 
                                borderRadius='10px' 
                                placeholder="DD/MM/YYYY" 
                                value={formatDateInput(selectedDate)} 
                                readOnly 
                                _placeholder={{ color: '#7988A9' }}
                                color='#7988A9'
                            />
                        </InputGroup>
                        <Menu.Root>
                            <Menu.Trigger asChild>
                                <InputGroup 
                                    startElement={<Calendar1 size="18" color="#7988A9" variant="Outline"/>}
                                    bg='#F7F7F7' 
                                    borderRadius='6px'
                                    h='42px'
                                    w='full'
                                    outline='none'
                                    >
                                    <Input 
                                        cursor='pointer'
                                        bg='#FFFFFF' 
                                        borderRadius='10px' 
                                        placeholder="00:00" 
                                        value={time} 
                                        _placeholder={{ color: '#7988A9' }}
                                        color='#7988A9'
                                    />
                                </InputGroup>
                            </Menu.Trigger>
                            <Menu.Positioner>
                                <Menu.Content w='190px' h='252px' borderRadius='10px' border='1px solid' borderColor='#CDD6E9' display='flex' flexDirection='column' justifyContent='space-between' paddingY={4}>
                                    {
                                        timeSlots?.map((item, index) => (
                                            <Menu.Item 
                                                value={item} 
                                                key={index} 
                                                cursor='pointer'
                                                onClick={() => onTimeChange(item)}
                                            >
                                                <Text fontSize="sm" fontWeight="normal" flex="1" color='#464B50'>{item}</Text>
                                            </Menu.Item>
                                        ))
                                    }
                                </Menu.Content>
                            </Menu.Positioner>
                        </Menu.Root>
                    </HStack>

                <Flex align="center" justify="space-between" mb={3}>
                    <HStack w='full' justify="space-between">
                        <ArrowCircleLeft
                            size="32"
                            color="#d9e3f0"
                            variant="Bulk"
                            aria-label="Previous month"
                            cursor='pointer'
                            onClick={goPrevMonth}
                        />
                        <Text fontWeight="bold">
                            {viewDate.toLocaleString(undefined, { month: "long" })} {viewDate.getFullYear()}
                        </Text>
                        <ArrowCircleRight
                            size="32"
                            color="#d9e3f0"
                            variant="Bulk"
                            aria-label="Next month"
                            cursor='pointer'
                            onClick={goNextMonth}
                        />
                    </HStack>
                </Flex>

                <Grid templateColumns="repeat(7, 1fr)" gap={1} mb={2}>
                    {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((wd) => (
                    <Box key={wd} textAlign="center" fontSize="xs" fontWeight="bold" color="gray.600">
                        {wd}
                    </Box>
                    ))}
                </Grid>

                <VStack align="stretch">
                    {monthGrid.map((week, wi) => (
                    <Grid key={wi} templateColumns="repeat(7, 1fr)" gap={1}>
                        {week.map((cell, ci) => {
                        const isSelected =
                            cell.date.getFullYear() === selectedDate.getFullYear() &&
                            cell.date.getMonth() === selectedDate.getMonth() &&
                            cell.date.getDate() === selectedDate.getDate();

                        return (
                            <GridItem key={ci}>
                            <Button
                                onClick={() => onSelectDay(cell.date)}
                                size="sm"
                                w="full"
                                variant={isSelected ? "solid" : "ghost"}
                                bg={isSelected ? "teal.400" : cell.currentMonth ? "transparent" : "gray.50"}
                                color={isSelected ? "white" : "inherit"}
                                _hover={{ bg: isSelected ? "teal.500" : "gray.100" }}
                            >
                                <Text fontSize="sm">{cell.date.getDate()}</Text>
                            </Button>
                            </GridItem>
                        );
                        })}
                    </Grid>
                    ))}
                </VStack>
                </Box>
            </Flex>
        </Box>
    );
};

export  default DatePicker