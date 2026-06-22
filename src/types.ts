export interface Notification {
    id: string;
    message: string;
    read: boolean;
    timestamp: string;
}

export const MOCK_NOTIFICATIONS: Notification[] = [
    {
        id: "1",
        message: "Welcome to your new Notification Center!",
        read: false,
        timestamp: "2026-06-20T10:00:00Z",
    },
    {
        id: "2",
        message: "You have a new message from Support.",
        read: false,
        timestamp: "2026-06-20T10:30:00Z",
    },
    {
        id: "3",
        message: "Your subscription is expiring soon.",
        read: true,
        timestamp: "2026-06-19T15:00:00Z",
    },
    {
        id: "4",
        message: "New features are available!",
        read: false,
        timestamp: "2026-06-20T11:00:00Z",
    },
];