// /lib/users.ts
export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

export const users: User[] = [
  {
    id: 1,
    name: "Admin",
    email: "admin@example.com",
    password: "123456", 
  },
];

