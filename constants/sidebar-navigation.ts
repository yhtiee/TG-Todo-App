import { 
    NotificationBing, 
    Category,
    Stickynote,
    Folder2,
    People,
    Note,
    DocumentText,
    Call,
    TaskSquare,
    MenuBoard,
    Edit,
    MessageEdit
} from 'iconsax-react'; 


export const SIDEBAR_LINKS = [
  { label: "Home", icon: Category, href: "/" },
  { label: "MKVAnBinnen", icon: Stickynote, href: "/mkv-an-binnen" },
  { label: "Document Management", icon: Folder2, href: "/documents" },
  { label: "Patient Information", icon: People, href: "/patients" },
  { label: "Agenda", icon: Note, href: "/agenda" },

  { 
    label: "My Department", 
    icon: DocumentText, 
    children: [
        { label: "News",  href: "/news" },
        { label: "Members",  href: "/members" },
        { label: "To-Do",  href: "/todo" },
        { label: "Form Task",  href: "/form-task" },
        { label: "Follow Up System",  href: "/follow-up" },
        { label: "Group Settings",  href: "/group-settings"},
    ]
  },

  { label: "Phone Numbers", icon: Call, href: "/group/phone-numbers" },
  { label: "My To-Do Protocols", icon: TaskSquare, href: "/group/protocols" },
  { label: "My Notifications", icon: NotificationBing, href: "/notifications" },
  { label: "Knowledge Base", icon: MenuBoard, href: "/knowledge-base" },
  { label: "Super Admin", icon: MessageEdit, href: "/super-admin" },

  {
    label: "Admin",
    icon: Edit,
    children: [
      { label: "Agenda", href: "/admin/agenda" },
      { label: "News", href: "/admin/news" },
      { label: "Poll", href: "/admin/poll" },
      { label: "Department Rules", href: "/admin/rules" },
      { label: "Follow Up System", href: "/admin/follow-up" },
    ],
  },
];