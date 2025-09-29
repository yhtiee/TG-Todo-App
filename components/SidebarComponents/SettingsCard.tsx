import { Box, Flex, Select, Text, Image } from '@chakra-ui/react';
import { Switch } from "@chakra-ui/react"
import { IoChevronDownCircleOutline } from 'react-icons/io5';
import {
  useColorMode,
} from "@/components/ui/color-mode"

function SettingsCard() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box
      p={4}
      borderWidth="1px"
      borderRadius="10px"
      bg='#F7F7F7'
      borderColor='#CDD6E9'
    >
        <Flex
            alignItems="center"
            justifyContent="space-between"
            p={2}
            borderRadius="md"
            cursor="pointer"
            mb={2}
            bg='#FFFFFF'
        >
            <Flex alignItems="center">
            <Image
                src="england-flag.jpg"
                alt="English Flag"
                boxSize="24px"
                borderRadius="full"
                mr={3}
                border="1px solid"
                borderColor="gray.200"
            />
            <Text fontWeight="semibold" textStyle='sm'>English</Text>
            </Flex>

            {/* <Select
                variant="unstyled" // Removes default styling for better control
                icon={<IoChevronDownCircleOutline />}
                width="auto" // Allow it to size based on content
                pr={2} // Padding to prevent text overlapping the icon
                onChange={(e) => console.log('Selected language:', e.target.value)}
                defaultValue="english" // Set default value
                // You might need to adjust focus and hover states for the select to blend
                _focus={{ boxShadow: 'none' }}
                _hover={{}}
            >
                <option value="english">English</option>
                <option value="spanish">Spanish</option>
                <option value="french">French</option>
            </Select> */}
        </Flex>

        <Flex
            alignItems="center"
            justifyContent="space-between"
            p={2}
            borderRadius="md"
            bg='#FFFFFF'
            cursor="pointer"
            onClick={toggleColorMode}
        >
            <Text fontWeight="semibold" textStyle='sm'>Dark mode</Text>
            <Switch.Root>
                <Switch.HiddenInput />
                <Switch.Control
                    data-checked={colorMode === 'light' ? '' : undefined}
                    bg={colorMode === 'light' ? 'teal.500' : 'gray.300'} 
                    width="40px"
                    height="24px"
                    p="2px"
                    borderRadius="full"
                >
                    <Switch.Thumb
                    boxSize="20px"
                    bg="white"
                    shadow="sm"
                    transform={colorMode === 'light' ? 'translateX(16px)' : 'translateX(0)'}
                    transition="transform 0.2s"
                    />
                </Switch.Control>
            </Switch.Root>
        </Flex>
    </Box>
  );
}

export default SettingsCard;