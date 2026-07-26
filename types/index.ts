export interface Profile {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  skills: [string, string, string]; 
  department: string;
}