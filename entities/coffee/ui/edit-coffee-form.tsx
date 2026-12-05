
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
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  editCoffeeSchema,
  type EditCoffeeSchema,
} from "../schema/coffee.schema";
import coffeeApi from "../services/coffee.services";
import type { Coffee } from "../types/coffee.types";

export function EditCoffeeForm({ coffeeId }: { coffeeId: string }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [coffee, setCoffee] = useState<Coffee | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditCoffeeSchema>({
    resolver: zodResolver(editCoffeeSchema),
    defaultValues: {
      name: "",
      base_price: undefined,
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    const fetchCoffee = async () => {
      setIsLoading(true);
      setCoffee(null);

      const fetchedCoffee = await coffeeApi.getCoffeeById(coffeeId);

      if (cancelled) return;

      if (!fetchedCoffee) {
        setIsLoading(false);
        return;
      }

      setCoffee(fetchedCoffee);

      reset({
        name: fetchedCoffee.name,
        base_price: fetchedCoffee.base_price,
      });

      setIsLoading(false);
    };

    fetchCoffee();

    return () => {
      cancelled = true;
    };
  }, [isOpen, coffeeId, reset]);

  const handleUpdateCoffee = async (data: EditCoffeeSchema) => {
    try {
      const updated = await coffeeApi.updateCoffee(coffeeId, data);

      if (!updated) return;

      setIsOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to update coffee:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button variant="default" className="flex-1">
            Edit
          </Button>
        }
      />

      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleUpdateCoffee)}>
          <DialogHeader>
            <DialogTitle>Edit Coffee</DialogTitle>
            <DialogDescription>
              Update this coffee
            </DialogDescription>
          </DialogHeader>

          {isLoading ? (
            <p className="py-4">Loading coffee...</p>
          ) : !coffee ? (
            <p className="py-4 text-red-500">Coffee not found.</p>
          ) : (
            <FieldGroup>
              <Field>
                <Label htmlFor={`coffee-name-${coffeeId}`}>Name</Label>
                <Input
                  {...register("name")}
                  id={`coffee-name-${coffeeId}`}
                />
                {errors.name && (
                  <p className="text-red-500">{errors.name.message}</p>
                )}
              </Field>

              <Field>
                <Label htmlFor={`coffee-price-${coffeeId}`}>
                  Base price
                </Label>
                <Input
                  {...register("base_price", { valueAsNumber: true })}
                  id={`coffee-price-${coffeeId}`}
                  type="number"
                  min="0"
                  step="0.01"
                />
                {errors.base_price && (
                  <p className="text-red-500">
                    {errors.base_price.message}
                  </p>
                )}
              </Field>
            </FieldGroup>
          )}

          <DialogFooter>
            <DialogClose
              render={
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              variant="default"
              disabled={!coffee || isLoading || isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
