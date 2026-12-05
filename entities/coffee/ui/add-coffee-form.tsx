
"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  createCoffeeSchema,
  type CreateCoffeeSchema,
} from "../schema/coffee.schema";
import coffeeApi from "../services/coffee.services";

export function AddCoffeeForm() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateCoffeeSchema>({
    resolver: zodResolver(createCoffeeSchema),
    defaultValues: {
      name: "",
      base_price: undefined,
    },
  });

  const handleCreateCoffee = async (data: CreateCoffeeSchema) => {
    try {
      const created = await coffeeApi.createCoffee(data);

      if (!created) return;

      reset();
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to create coffee:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger render={<Button variant="default">Add Coffee</Button>} />

      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleCreateCoffee)}>
          <DialogHeader>
            <DialogTitle>Add Coffee</DialogTitle>
            <DialogDescription>
              Add a new coffee to the database
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
              <Label htmlFor="coffee-name">Name</Label>
              <Input
                {...register("name")}
                id="coffee-name"
                placeholder="Enter coffee name"
              />
              {errors.name && (
                <p className="text-red-500">{errors.name.message}</p>
              )}
            </Field>

            <Field>
              <Label htmlFor="coffee-price">Base price</Label>
              <Input
                {...register("base_price", { valueAsNumber: true })}
                id="coffee-price"
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter price"
              />
              {errors.base_price && (
                <p className="text-red-500">
                  {errors.base_price.message}
                </p>
              )}
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose
              render={
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              }
            />
            <Button type="submit" variant="default" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Coffee"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
