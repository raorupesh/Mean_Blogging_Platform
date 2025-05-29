// filepath: /workspaces/SQ2025-CPSC5200-Team-3/services/UserService.ts
import fs from 'fs/promises';
import path from 'path';

export interface User {
    id: number;
    name: string;
}

export class UserService {
    private static usersPath = path.join(process.cwd(), 'db', 'users.json');
    private static cachedUsers: User[] | null = null;

    public static async getUsers(): Promise<User[]> {
        if (this.cachedUsers !== null) {
            return this.cachedUsers;
        }

        try {
            const data = await fs.readFile(this.usersPath, 'utf-8');
            // Remove comments if present (since JSON files shouldn't have comments but our examples do)
            const jsonData = data.replace(/^\s*\/\/.*$/gm, '');
            this.cachedUsers = JSON.parse(jsonData);
            if (this.cachedUsers === null) {
                return [];
            }
            return this.cachedUsers;
        } catch (error) {
            console.error('Error reading users data:', error);
            return [];
        }
    }

    public static async getUserById(id: number): Promise<User | undefined> {
        const users = await this.getUsers();
        return users.find(user => user.id === id);
    }
}