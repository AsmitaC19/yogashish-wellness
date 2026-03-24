/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Membership } from "@/types/Admin";
import { MembershipService } from "@/services/membership.service";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const AdminMemberships = () => {
  const [open, setOpen] = useState(false);
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [classes, setClasses] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<any>({});

  const [editingMembership, setEditingMembership] = useState<Membership | null>(
    null,
  );

  const classesValue =
    classes.trim().toLowerCase() === "unlimited"
      ? "unlimited"
      : Number(classes);

  useEffect(() => {
    fetchMemberships();
  }, []);

  const validateField = (field: string, value: any) => {
    let error = "";

    if (field === "name") {
      if (!value.trim()) error = "Package name is required";
    }

    if (field === "price") {
      if (value === "" || value === null) error = "Price is required";
      else if (value <= 0) error = "Price must be greater than 0";
    }

    if (field === "classes") {
      if (!value.trim()) error = "Classes info is required";
      else if (
        value.trim().toLowerCase() !== "unlimited" &&
        isNaN(Number(value))
      ) {
        error = 'Enter a number or "unlimited"';
      }
    }

    if (field === "description") {
      if (!value.trim()) error = "Description is required";
    }

    setErrors((prev: any) => ({ ...prev, [field]: error }));
  };

  const validateAll = () => {
    const newErrors: any = {};

    if (!name.trim()) newErrors.name = "Package name is required";

    if (price === "" || price === null) {
      newErrors.price = "Price is required";
    } else if (price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (!classes.trim()) {
      newErrors.classes = "Classes info is required";
    } else if (
      classes.trim().toLowerCase() !== "unlimited" &&
      isNaN(Number(classes))
    ) {
      newErrors.classes = 'Enter a number or "unlimited"';
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEditClick = (membership: Membership) => {
    setEditingMembership(membership);
    setName(membership.name);
    setPrice(membership.price);
    setClasses(
      typeof membership.classes === "number"
        ? membership.classes.toString()
        : "unlimited",
    );
    setDescription(membership.description);
    setErrors({});
    setOpen(true);
  };

  const handleSave = async () => {
    if (!validateAll()) return;

    try {
      if (editingMembership) {
        await MembershipService.update(editingMembership._id, {
          name,
          price: Number(price),
          duration: "monthly",
          classes: classesValue,
          description,
        });
        toast.success("Membership updated");
        setEditingMembership(null);
      } else {
        await MembershipService.create({
          name,
          price: Number(price),
          duration: "monthly",
          classes: classesValue,
          description,
        });
        toast.success("Membership created");
      }

      setName("");
      setPrice("");
      setClasses("");
      setDescription("");
      setErrors({});
      setOpen(false);

      fetchMemberships();
    } catch (err: any) {
      toast.error(err.message || "Failed to save membership");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    await MembershipService.delete(id);
    toast.success(`Deleted ${name} membership`);
    fetchMemberships();
  };

  const fetchMemberships = async () => {
    const res = await MembershipService.getAll();
    setMemberships(res);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Membership Packages</h2>
          <p className="text-muted-foreground">Manage subscription plans</p>
        </div>

        <Dialog
          open={open}
          onOpenChange={(isOpen) => {
            setOpen(isOpen);

            if (!isOpen) {
              setErrors({});
              setName("");
              setPrice("");
              setClasses("");
              setDescription("");
              setEditingMembership(null);
            }
          }}
        >
          {" "}
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Package
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingMembership ? "Edit Package" : "Add Membership Package"}
              </DialogTitle>
              <DialogDescription>
                Create or update subscription plan
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* NAME */}
              <div className="space-y-2">
                <Label>Package Name</Label>
                <Input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    validateField("name", e.target.value);
                  }}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              {/* PRICE */}
              <div className="space-y-2">
                <Label>Price ($)</Label>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => {
                    const val =
                      e.target.value === "" ? "" : Number(e.target.value);
                    setPrice(val);
                    validateField("price", val);
                  }}
                  className={errors.price ? "border-red-500" : ""}
                />
                {errors.price && (
                  <p className="text-sm text-red-500">{errors.price}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Classes per Month</Label>
                <Input
                  value={classes}
                  onChange={(e) => {
                    setClasses(e.target.value);
                    validateField("classes", e.target.value);
                  }}
                  placeholder="8 or unlimited"
                  className={errors.classes ? "border-red-500" : ""}
                />
                {errors.classes && (
                  <p className="text-sm text-red-500">{errors.classes}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    validateField("description", e.target.value);
                  }}
                  className={errors.description ? "border-red-500" : ""}
                />
                {errors.description && (
                  <p className="text-sm text-red-500">{errors.description}</p>
                )}
              </div>

              <Button onClick={handleSave} className="w-full">
                {editingMembership ? "Update Package" : "Create Package"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* CARDS */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {memberships.map((membership) => (
          <Card key={membership._id}>
            <CardHeader>
              <div className="flex justify-between">
                <div>
                  <CardTitle>{membership.name}</CardTitle>
                  <CardDescription>
                    $ {membership.price}/{membership.duration}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      membership.subscribers > 0
                        ? "bg-green-500"
                        : "bg-gray-400"
                    }`}
                  />
                  <span className="text-sm font-medium">
                    {membership.subscribers}
                  </span>
                  <span className="text-xs text-muted-foreground hidden sm:inline">
                    active members
                  </span>
                </div>{" "}
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-sm">{membership.description}</p>
              <p className="text-sm mt-2 font-medium">
                {typeof membership.classes === "number"
                  ? `${membership.classes} classes/month`
                  : "Unlimited classes"}
              </p>

              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEditClick(membership)}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(membership._id, membership.name)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminMemberships;
