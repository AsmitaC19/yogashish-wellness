import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Edit, Trash2, Clock, Users, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

type ClassItem = {
  _id: string;
  name: string;
  day: string;
  time: string;
  level: string;
  capacity: number;
  booked: number;
  location: string;
};

type FormState = {
  name: string;
  day: string;
  time: string;
  level: string;
  capacity: string;
  booked?: number;
  location: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const defaultForm: FormState = {
  name: "",
  day: "",
  time: "",
  level: "",
  capacity: "",
  booked: 0,
  location: "",
};

const InstructorSchedule = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [schedule, setSchedule] = useState<ClassItem[]>([]);
  const [form, setForm] = useState<FormState>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const instructor = JSON.parse(localStorage.getItem("user") || "{}");
  const instructorId = instructor.id;
  const instructorName = instructor.name;

  const fetchSchedule = async () => {
    try {
      if (!instructorId) return;

      const res = await fetch(
        `http://localhost:5000/api/bookings/${instructorId}/bookings`,
      );
      if (!res.ok) throw new Error("Failed to fetch classes with bookings");

      const data = await res.json();
      setSchedule(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load schedule");
    }
  };

  useEffect(() => {
    if (instructorId) fetchSchedule();
  }, [instructorId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "Class name is required";
    if (!form.day) newErrors.day = "Please select a day";

    if (!form.time.trim()) newErrors.time = "Time is required";
    else {
      const timePattern =
        /^([1-9]|1[0-2]):[0-5][0-9] (AM|PM) - ([1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/;
      if (!timePattern.test(form.time))
        newErrors.time = "Time must be in format: 6:00 AM - 7:00 AM";
    }

    if (!form.level) newErrors.level = "Please select level";
    if (!form.location.trim()) newErrors.location = "Location is required";

    if (!form.capacity) newErrors.capacity = "Capacity is required";
    else if (isNaN(Number(form.capacity)))
      newErrors.capacity = "Capacity must be a number";
    else if (Number(form.capacity) <= 0)
      newErrors.capacity = "Capacity must be greater than 0";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;

    try {
      const payload = {
        ...form,
        capacity: Number(form.capacity),
        instructorId,
        instructorName,
      };

      if (editingId) {
        await fetch(`http://localhost:5000/api/classes/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        toast.success("Class updated");
      } else {
        await fetch("http://localhost:5000/api/classes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        toast.success("Class added");
      }

      setOpen(false);
      setForm(defaultForm);
      setEditingId(null);
      setErrors({});
      fetchSchedule();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save class");
    }
  };

  const handleDelete = async (id: string, className: string) => {
    try {
      await fetch(`http://localhost:5000/api/classes/${id}`, {
        method: "DELETE",
      });
      toast.success(`Deleted ${className}`);
      fetchSchedule();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete class");
    }
  };

  const handleEdit = (classItem: ClassItem) => {
    setForm({
      name: classItem.name,
      day: classItem.day,
      time: classItem.time,
      level: classItem.level,
      capacity: String(classItem.capacity),
      booked: classItem.booked,
      location: classItem.location,
    });
    setEditingId(classItem._id);
    setErrors({});
    setOpen(true);
  };

  const handleAddNew = () => {
    setForm(defaultForm);
    setEditingId(null);
    setErrors({});
    setOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Manage Schedule</h2>
          <p className="text-muted-foreground">
            Create and edit your class schedule
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add Class
        </Button>
      </div>

      <Dialog
        open={open}
        onOpenChange={(val) => {
          setOpen(val);
          if (!val) setErrors({});
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Class" : "Add Class"}</DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update the class details"
                : "Create a new class session"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Input
                name="name"
                placeholder="Class Name"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? "border-red-500" : ""}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
            </div>

            <div>
              <Input
                name="time"
                placeholder="6:00 AM - 7:00 AM"
                value={form.time}
                onChange={handleChange}
                className={errors.time ? "border-red-500" : ""}
              />
              {errors.time && (
                <p className="text-red-500 text-sm">{errors.time}</p>
              )}
            </div>

            <div>
              <Input
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
                className={errors.location ? "border-red-500" : ""}
              />
              {errors.location && (
                <p className="text-red-500 text-sm">{errors.location}</p>
              )}
            </div>

            <div>
              <Input
                type="number"
                name="capacity"
                placeholder="Capacity"
                value={form.capacity}
                onChange={handleChange}
                className={errors.capacity ? "border-red-500" : ""}
              />
              {errors.capacity && (
                <p className="text-red-500 text-sm">{errors.capacity}</p>
              )}
            </div>

            <Select
              value={form.day}
              onValueChange={(val) =>
                setForm((prev) => ({ ...prev, day: val }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select day" />
              </SelectTrigger>
              <SelectContent>
                {[
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ].map((day) => (
                  <SelectItem key={day} value={day}>
                    {day}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.day && <p className="text-red-500 text-sm">{errors.day}</p>}

            <Select
              value={form.level}
              onValueChange={(val) =>
                setForm((prev) => ({ ...prev, level: val }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                {["Beginner", "Intermediate", "Advanced", "All"].map(
                  (level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
            {errors.level && (
              <p className="text-red-500 text-sm">{errors.level}</p>
            )}

            <Button onClick={handleSave} className="w-full">
              {editingId ? "Update Class" : "Save Class"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4">
        {schedule.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No classes created yet
          </p>
        )}

        {schedule.map((classItem) => (
          <Card key={classItem._id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{classItem.name}</CardTitle>
                  <CardDescription className="flex flex-wrap gap-4 mt-2">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {classItem.day}, {classItem.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {classItem.location}
                    </span>
                  </CardDescription>
                </div>
                <Badge>{classItem.level}</Badge>
              </div>
            </CardHeader>

            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {classItem.booked}/{classItem.capacity} spots filled
                </p>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(classItem)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(classItem._id, classItem.name)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default InstructorSchedule;
