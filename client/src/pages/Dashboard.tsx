import { useStudents } from "@/hooks/use-students";
import { StudentDialog } from "@/components/StudentDialog";
import { DeleteAlert } from "@/components/DeleteAlert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, GraduationCap, Users, LayoutDashboard, Pencil, BookOpen, Calendar, Mail } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: students, isLoading, error } = useStudents();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students?.filter(student => 
    student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Navigation Header */}
      <header className="sticky top-0 z-30 w-full border-b bg-white/80 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Academia<span className="text-primary">Admin</span></span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border/50">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
              System Operational
            </div>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-xs shadow-md">
              AD
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 animate-in">
        {/* Page Title & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground">Student Directory</h1>
            <p className="text-muted-foreground mt-1 text-lg">Manage enrollments, academic records, and profiles.</p>
          </div>
          <StudentDialog mode="create" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-none shadow-md bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 font-medium mb-1">Total Students</p>
                  <h3 className="text-3xl font-display font-bold">{students?.length || 0}</h3>
                </div>
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-md bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground font-medium mb-1">Active Courses</p>
                  <h3 className="text-3xl font-display font-bold text-foreground">
                    {students ? new Set(students.map(s => s.course)).size : 0}
                  </h3>
                </div>
                <div className="bg-primary/10 p-3 rounded-xl">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground font-medium mb-1">Average GPA</p>
                  <h3 className="text-3xl font-display font-bold text-foreground">
                    {students && students.length > 0 
                      ? (students.reduce((acc, curr) => acc + Number(curr.gpa || 0), 0) / students.length).toFixed(2) 
                      : "0.00"}
                  </h3>
                </div>
                <div className="bg-accent/10 p-3 rounded-xl">
                  <LayoutDashboard className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Card */}
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm overflow-hidden rounded-2xl">
          <CardHeader className="border-b bg-white/50 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl">Enrolled Students</CardTitle>
              <CardDescription>View and manage all student records.</CardDescription>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search students..." 
                className="pl-9 bg-white border-muted shadow-sm focus:ring-primary/20 transition-all rounded-xl"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="space-y-4 p-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-[250px]" />
                      <Skeleton className="h-4 w-[200px]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="p-12 text-center">
                <div className="mx-auto h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                  <LayoutDashboard className="h-8 w-8 text-destructive" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Failed to load students</h3>
                <p className="text-muted-foreground">Please check your connection and try again.</p>
              </div>
            ) : filteredStudents?.length === 0 ? (
              <div className="p-16 text-center">
                <div className="mx-auto h-20 w-20 bg-muted rounded-full flex items-center justify-center mb-6">
                  <Users className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">No students found</h3>
                <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                  We couldn't find any students matching your search criteria. Try adjusting your filters or add a new student.
                </p>
                <StudentDialog mode="create" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead className="hidden md:table-cell">Contact</TableHead>
                      <TableHead className="hidden md:table-cell">Course</TableHead>
                      <TableHead className="hidden lg:table-cell">GPA</TableHead>
                      <TableHead className="hidden lg:table-cell">Enrollment</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents?.map((student) => (
                      <TableRow key={student.id} className="group hover:bg-muted/30 transition-colors">
                        <TableCell className="font-mono text-xs font-medium text-muted-foreground">
                          {student.studentId}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary font-bold text-sm shadow-sm border border-primary/10">
                              {student.firstName[0]}{student.lastName[0]}
                            </div>
                            <div>
                              <div className="font-semibold text-foreground">{student.firstName} {student.lastName}</div>
                              <div className="text-xs text-muted-foreground md:hidden">{student.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Mail className="h-3.5 w-3.5 mr-2" />
                            {student.email}
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
                            {student.course}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell font-medium">
                          {student.gpa ? Number(student.gpa).toFixed(2) : 'N/A'}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">
                          <div className="flex items-center">
                            <Calendar className="h-3.5 w-3.5 mr-2 opacity-70" />
                            {new Date(student.enrollmentDate).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <StudentDialog 
                              mode="edit" 
                              student={student}
                              trigger={
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              }
                            />
                            <DeleteAlert id={student.id} studentName={`${student.firstName} ${student.lastName}`} />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
