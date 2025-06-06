import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { hashPassword, comparePassword } from "@/lib/auth";

export interface UserCreateData {
  name: string;
  email: string;
  password: string;
  bio?: string;
}

export interface UserUpdateData {
  name?: string;
  email?: string;
  bio?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export class AuthService {
  static async getUserByEmail(email: string) {
    return await db.query.users.findFirst({
      where: eq(users.email, email),
    });
  }

  static async getUserById(id: number) {
    return await db.query.users.findFirst({
      where: eq(users.id, id),
    });
  }

  static async createUser(data: UserCreateData) {
    const hashedPassword = await hashPassword(data.password);
    
    const result = await db.insert(users)
      .values({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        bio: data.bio,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    // Return user without password
    const { password, ...userWithoutPassword } = result[0];
    return userWithoutPassword;
  }

  static async updateUser(id: number, data: UserUpdateData) {
    const result = await db
      .update(users)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();

    // Return user without password
    const { password, ...userWithoutPassword } = result[0];
    return userWithoutPassword;
  }

  static async validateLogin(email: string, password: string) {
    const user = await this.getUserByEmail(email);
    
    if (!user) {
      return null;
    }

    const isPasswordValid = await comparePassword(password, user.password);
    
    if (!isPasswordValid) {
      return null;
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async deleteUser(id: number) {
    const result = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning();

    return result[0];
  }
}