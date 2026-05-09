export type TeammateRow = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'pending' | 'banned';
  joined: string;
  score: number;
};

export const TEAMMATES: TeammateRow[] = [
  { id: '1', name: 'Aisha Karim', email: 'aisha@example.com', role: 'admin', status: 'active', joined: '2024-01-12', score: 92 },
  { id: '2', name: 'Bruno Costa', email: 'bruno@example.com', role: 'editor', status: 'active', joined: '2024-02-04', score: 78 },
  { id: '3', name: 'Chloé Martin', email: 'chloe@example.com', role: 'viewer', status: 'pending', joined: '2024-02-19', score: 51 },
  { id: '4', name: 'Daniel Park', email: 'daniel@example.com', role: 'editor', status: 'active', joined: '2024-03-02', score: 88 },
  { id: '5', name: 'Elena Rossi', email: 'elena@example.com', role: 'admin', status: 'banned', joined: '2024-03-15', score: 33 },
  { id: '6', name: 'Faisal Ali', email: 'faisal@example.com', role: 'viewer', status: 'active', joined: '2024-03-30', score: 67 },
  { id: '7', name: 'Grace Wong', email: 'grace@example.com', role: 'editor', status: 'pending', joined: '2024-04-08', score: 72 },
  { id: '8', name: 'Hiroshi Tan', email: 'hiroshi@example.com', role: 'admin', status: 'active', joined: '2024-04-22', score: 95 },
  { id: '9', name: 'Imani Okafor', email: 'imani@example.com', role: 'viewer', status: 'active', joined: '2024-05-01', score: 81 },
  { id: '10', name: 'Jakub Novak', email: 'jakub@example.com', role: 'editor', status: 'pending', joined: '2024-05-14', score: 58 },
  { id: '11', name: 'Kavya Iyer', email: 'kavya@example.com', role: 'admin', status: 'active', joined: '2024-05-29', score: 89 },
  { id: '12', name: 'Liam O’Brien', email: 'liam@example.com', role: 'viewer', status: 'banned', joined: '2024-06-10', score: 24 },
];

export const MONTHLY_DATA = [
  { month: 'Jan', revenue: 12400, orders: 320 },
  { month: 'Feb', revenue: 15200, orders: 410 },
  { month: 'Mar', revenue: 14100, orders: 380 },
  { month: 'Apr', revenue: 17800, orders: 460 },
  { month: 'May', revenue: 19500, orders: 510 },
  { month: 'Jun', revenue: 22100, orders: 590 },
  { month: 'Jul', revenue: 24800, orders: 640 },
  { month: 'Aug', revenue: 27300, orders: 720 },
];

export const CHANNEL_DATA = [
  { channel: 'Direct', sales: 4200 },
  { channel: 'Search', sales: 3100 },
  { channel: 'Social', sales: 2400 },
  { channel: 'Email', sales: 1800 },
  { channel: 'Partners', sales: 1300 },
];
