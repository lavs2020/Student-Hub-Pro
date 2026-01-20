import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // GET /api/students
  app.get(api.students.list.path, async (req, res) => {
    const students = await storage.getStudents();
    res.json(students);
  });

  // GET /api/students/:id
  app.get(api.students.get.path, async (req, res) => {
    const student = await storage.getStudent(Number(req.params.id));
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  });

  // POST /api/students
  app.post(api.students.create.path, async (req, res) => {
    try {
      const input = api.students.create.input.parse(req.body);
      const student = await storage.createStudent(input);
      res.status(201).json(student);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // PUT /api/students/:id
  app.put(api.students.update.path, async (req, res) => {
    try {
      const input = api.students.update.input.parse(req.body);
      const updated = await storage.updateStudent(Number(req.params.id), input);
      if (!updated) {
        return res.status(404).json({ message: 'Student not found' });
      }
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // DELETE /api/students/:id
  app.delete(api.students.delete.path, async (req, res) => {
    const existing = await storage.getStudent(Number(req.params.id));
    if (!existing) {
      return res.status(404).json({ message: 'Student not found' });
    }
    await storage.deleteStudent(Number(req.params.id));
    res.status(204).send();
  });

  // Seed data
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getStudents();
  if (existing.length === 0) {
    await storage.createStudent({
      studentId: "STD-2024-001",
      firstName: "Alice",
      lastName: "Smith",
      email: "alice.smith@example.com",
      age: 20,
      course: "Computer Science",
      enrollmentDate: "2024-09-01",
      gpa: "3.80"
    });
    await storage.createStudent({
      studentId: "STD-2024-002",
      firstName: "Bob",
      lastName: "Johnson",
      email: "bob.johnson@example.com",
      age: 22,
      course: "Mathematics",
      enrollmentDate: "2023-09-01",
      gpa: "3.50"
    });
    await storage.createStudent({
      studentId: "STD-2024-003",
      firstName: "Charlie",
      lastName: "Brown",
      email: "charlie.brown@example.com",
      age: 21,
      course: "Physics",
      enrollmentDate: "2024-01-15",
      gpa: "3.20"
    });
    console.log("Database seeded!");
  }
}
