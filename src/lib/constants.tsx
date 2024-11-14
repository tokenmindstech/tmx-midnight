import {
  ArrowLeftRight,
  Banknote,
  Bell,
  BookUser,
  Clipboard,
  ListX,
  Mail,
  Scroll,
  Settings,
  User,
  Users,
} from "lucide-react";
const navItems: NavItem[] = [
  {
    title: "Operations",
    items: [
      {
        title: "Transactions",
        url: "/",
        icon: <ArrowLeftRight />,
      },
      {
        title: "Orders",
        url: "/",
        icon: <Scroll />,
      },
      {
        title: "Accounts",
        url: "/",
        icon: <BookUser />,
      },
      {
        title: "Customers",
        url: "/",
        icon: <User />,
      },
      {
        title: "Mails",
        url: "/",
        icon: <Mail />,
      },
      {
        title: "Payouts",
        url: "/",
        icon: <Banknote />,
      },
      {
        title: "Reports",
        url: "/",
        icon: <Clipboard />,
      },
    ],
  },
  {
    title: "Configuration",
    items: [
      {
        title: "Settings",
        url: "/",
        icon: <Settings />,
      },
      {
        title: "Users",
        url: "/",
        icon: <Users />,
      },
      {
        title: "Notifications",
        url: "/",
        icon: <Bell />,
      },
      {
        title: "Blocklists",
        url: "/",
        icon: <ListX />,
      },
    ],
  },
];

export default navItems;
