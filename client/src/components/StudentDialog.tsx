import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StudentForm } from "./StudentForm";
import { useCreateStudent, useUpdateStudent } from "@/hooks/use-students";
import { Plus, Pencil } from "lucide-react";
import type { Student } from "@shared/schema";

interface StudentDialogProps {
  mode: "create" | "edit";
  student?: Student;
  trigger?: React.ReactNode;
}

export function StudentDialog({ mode, student, trigger }: StudentDialogProps) {
  const [open, setOpen] = useState(false);
  const createMutation = useCreateStudent();
  const updateMutation = useUpdateStudent();

  const handleSubmit = async (data: any) => {
    try {
      if (mode === "create") {
        await createMutation.mutateAsync(data);
      } else if (mode === "edit" && student) {
        await updateMutation.mutateAsync({ id: student.id, ...data });
      }
      setOpen(false);
    } catch (error) {
      // Error handled by hook
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;
  const title = mode === "create" ? "Add New Student" : "Edit Student Details";
  const description = mode === "create" 
    ? "Enter the student's information below to create a new record." 
    : "Make changes to the student's profile here.";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5">
            <Plus className="mr-2 h-4 w-4" />
            Add Student
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] rounded-2xl flex flex-col justify-center">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display text-primary">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <StudentForm
          defaultValues={student ? {
            ...student,
            // Format date for input if it exists
            enrollmentDate: String(student.enrollmentDate).split('T')[0]
          } : undefined}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          submitLabel={mode === "create" ? "Create Student" : "Save Changes"}
        />
      </DialogContent>
    </Dialog>
  );
}
