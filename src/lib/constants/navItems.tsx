import {
  ArrowLeftRight,
  Banknote,
  // Bell,
  BookUser,
  Building2,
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
        url: "/transactions",
        icon: <ArrowLeftRight />,
      },
      {
        title: "Orders",
        url: "/orders",
        icon: <Scroll />,
      },
      {
        title: "Institutional Wallets",
        url: "/institutional-wallets",
        icon: <BookUser />,
      },
      {
        title: "Investors",
        url: "/investors",
        icon: <User />,
      },
      {
        title: "Assets",
        url: "/assets",
        icon: <Building2 />,
      },
      {
        title: "Mails",
        url: "/mails",
        icon: <Mail />,
      },
      {
        title: "Payouts",
        url: "/payouts",
        icon: <Banknote />,
      },
      {
        title: "Reports",
        url: "/reports",
        icon: <Clipboard />,
      },
    ],
  },
  {
    title: "Configuration",
    items: [
      {
        title: "Settings",
        url: "/settings",
        icon: <Settings />,
      },
      {
        title: "Users",
        url: "/users",
        icon: <Users />,
      },
      // {
      //   title: "Notifications",
      //   url: "/notifications",
      //   icon: <Bell />,
      // },
      {
        title: "Blocklists",
        url: "/blocklists",
        icon: <ListX />,
      },
    ],
  },
];

export default navItems;
