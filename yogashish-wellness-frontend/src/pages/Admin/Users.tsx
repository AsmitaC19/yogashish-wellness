import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Trash2, Search } from "lucide-react";
import { toast } from "sonner";
import { User } from "@/types/Admin";
import { AdminService } from "@/services/admin.service";
import AddAdminModal from "@/components/AddAdminModal";

interface FormValues {
  name: string;
  email: string;
  password: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
}

export const validationForm = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};

  const nameRegex = /^[A-Za-z][A-Za-z\s]*$/;
  const emailRegex = /^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    errors.name = "Name is required";
  } else if (trimmedName.length < 3) {
    errors.name = "Name must be at least 3 characters";
  } else if (trimmedName.length > 50) {
    errors.name = "Name must not exceed 50 characters";
  } else if (!nameRegex.test(trimmedName)) {
    errors.name =
      "Name must start with a letter and contain only letters & spaces";
  }

  if (!trimmedEmail) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = "Email must be valid (example: john123@example.com)";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (!passwordRegex.test(values.password)) {
    errors.password =
      "Password must be 8+ chars with uppercase, lowercase, number & special character";
  }

  return errors;
};

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      const data = await AdminService.getUsers();
      setUsers(data);
    } catch (err) {
      toast.error("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (id: string, role: string) => {
    try {
      await AdminService.updateUserRole(id, role);
      toast.success("User role updated");
      fetchUsers();
    } catch (err) {
      toast.error("Failed to update role");
    }
  };

  const openEditDialog = (user: User) => {
    setEditingUser(user);
    setOpen(true);
  };

  const handleDelete = async (id: string, name: string) => {
    try {
      await AdminService.deleteUser(id);
      toast.success(`Deleted ${name}'s account`);
      fetchUsers();
    } catch (err) {
      toast.error("Failed to delete user");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSave = (values: FormValues) => {
    const errors = validationForm(values);
    if (Object.keys(errors).length > 0) {
      if (errors.name) toast.error(errors.name);
      else if (errors.email) toast.error(errors.email);
      else if (errors.password) toast.error(errors.password);
      return;
    }

    toast.success("User account updated");
    setOpen(false);
    fetchUsers();
  };

  return (
    <div className="space-y-6 pt-6 px-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">
            User Management
          </h2>
          <p className="text-muted-foreground">
            Manage user accounts and roles
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Accounts</CardTitle>
          <CardDescription>
            View and manage all registered users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 border rounded w-full py-2"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user._id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Select
                      value={user.role}
                      onValueChange={(value) =>
                        handleRoleChange(user._id, value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue>{user.role}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="instructor">Instructor</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">{user.status ?? "active"}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(user._id, user.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminUsers;
