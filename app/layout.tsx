import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Provider } from "@/components/ui/provider";
import { Grid, GridItem, Box } from "@chakra-ui/react";
import SideBar from "@/components/SidebarComponents/Sidebar";
import TopNav from "@/components/NavComponents/TopNav";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MKV Dashboard",
  description: "MKV multipurpose dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={plusJakarta.className}>
        <Provider>
          <Grid
            templateColumns="300px 1fr"
            templateRows="auto 1fr"
            minH="100vh"
            bg="gray.50"
          >
            {/* Sidebar */}
            <GridItem
              rowSpan={2}
              bg="white"
              borderRight="1px solid"
              borderColor="#CDD6E9"
              overflowY="auto"
              overflowX="hidden"
              position="sticky"
              top="0"
              h="100vh"
            >
              <SideBar />
            </GridItem>

            {/* Top Navigation */}
            <GridItem
              as="header"
              bg="white"
              borderBottom="1px solid"
              borderColor="#CDD6E9"
              px={6}
              py={4}
              display="flex"
              alignItems="center"
              position="sticky"
              top="0"
              zIndex={10}
            >
              <TopNav />
            </GridItem>

            {/* Main Content */}
            <GridItem
              as="main"
              px={12}
              py={6}
              overflowY="auto"
              bg="#F7F7F7"
            >
              <Box maxW="100%" h="100%" bg='#FFFFFF' borderRadius={'10px'}>
                {children}
              </Box>
            </GridItem>
          </Grid>
        </Provider>
      </body>
    </html>
  );
}
