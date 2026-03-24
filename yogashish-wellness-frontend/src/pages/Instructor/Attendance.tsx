import { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Calendar } from "lucide-react";
import { toast } from "sonner";

interface Student {
  _id: string;
  name: string;
  email: string;
  present: boolean;
}

interface ClassData {
  _id: string;
  name: string;
  day: string;
  time: string;
}

const BACKEND_URL = "http://localhost:5000";

const Attendance = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [classes, setClasses] = useState<ClassData[]>([]);
  const attendanceByClassRef = useRef<Record<string, Student[]>>({});

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const today = days[new Date().getDay()];

  const selectedClassData = classes.find((c) => c._id === selectedClass);

  const isClassToday = selectedClassData?.day === today;

  useEffect(() => {
    fetch(`${BACKEND_URL}/api/attendance/classes`)
      .then((res) => res.json())
      .then((data) => setClasses(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (!selectedClass) return;

    if (attendanceByClassRef.current[selectedClass]) {
      setStudents(attendanceByClassRef.current[selectedClass]);
      return;
    }

    if (isClassToday) {
      fetch(`${BACKEND_URL}/api/attendance/${selectedClass}`)
        .then((res) => res.json())
        .then((data) => {
          setStudents(data.students);
          attendanceByClassRef.current[selectedClass] = data.students;
        })
        .catch((err) => console.error(err));
    }
  }, [isClassToday, selectedClass]);

  const toggleAttendance = (id: string) => {
    setStudents((prev) => {
      const updated = prev.map((s) =>
        s._id === id ? { ...s, present: !s.present } : s,
      );

      if (selectedClass) {
        attendanceByClassRef.current[selectedClass] = updated;
      }

      return updated;
    });
  };

  const handleSave = async () => {
    try {
      if (!selectedClassData) throw new Error("No class selected");

      const attendance = students.map((s) => ({
        studentId: s._id,
        present: s.present,
      }));

      const res = await fetch(
        `${BACKEND_URL}/api/attendance/${selectedClass}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            attendance,
            className: selectedClassData.name,
          }),
        },
      );

      if (!res.ok) throw new Error("Failed to save attendance");

      const data = await res.json();

      attendanceByClassRef.current[selectedClass] = students;

      const presentCount = students.filter((s) => s.present).length;

      toast.success(
        `Attendance saved: ${presentCount}/${students.length} present`,
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to save attendance");
    }
  };

  const handleCancel = () => {
    if (!selectedClass) return;

    const savedAttendance = attendanceByClassRef.current[selectedClass] || [];
    setStudents(savedAttendance);

    toast(`Changes canceled for this class`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Mark Attendance</h2>
        <p className="text-muted-foreground">
          Record student attendance for your classes
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Class</CardTitle>
          <CardDescription>Choose a class to mark attendance</CardDescription>
        </CardHeader>

        <CardContent>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger>
              <SelectValue placeholder="Select a class" />
            </SelectTrigger>

            <SelectContent>
              {classes.map((cls) => (
                <SelectItem key={cls._id} value={cls._id}>
                  {cls.name} - {cls.day} {cls.time}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedClass && (
        <>
          {!isClassToday && (
            <div className="p-4 border rounded-lg bg-yellow-50 text-yellow-800">
              Attendance cannot be marked today. This class is scheduled on{" "}
              {selectedClassData?.day}.
            </div>
          )}

          {isClassToday && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Student List</CardTitle>
                    <CardDescription>
                      {students.filter((s) => s.present).length}/
                      {students.length} students present
                    </CardDescription>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {new Date().toLocaleDateString()}
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                {students.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center">
                    No students found for this class.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {students.map((student) => (
                      <div
                        key={student._id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox
                            id={`student-${student._id}`}
                            checked={student.present}
                            onCheckedChange={() =>
                              toggleAttendance(student._id)
                            }
                          />

                          <div>
                            <label
                              htmlFor={`student-${student._id}`}
                              className="font-medium cursor-pointer"
                            >
                              {student.name}
                            </label>
                          </div>
                        </div>

                        <span
                          className={`text-sm font-medium ${
                            student.present
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {student.present ? "Present" : "Absent"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>

            <Button onClick={handleSave} disabled={!isClassToday}>
              Save Attendance
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default Attendance;
