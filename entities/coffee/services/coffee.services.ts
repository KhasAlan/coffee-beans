
import { api } from "@/shared/api/api-instance";
import { Coffee } from "../types/coffee.types";

const coffeeApi = {

  getAllCoffee: async () => {
    try {
      const response = await api.get<Coffee[]>("/coffee");
      return response.data;
    } catch (error) {
      console.error("Failed to fetch coffee", error);
      return [];
    }
  },


  getCoffeeById: async (id: string) => {
    try {
      const response = await api.get<Coffee>(`/coffee/${id}`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch coffee", error);
      return null;
    }
  },

 
  createCoffee: async (
    coffee: Pick<Coffee, "name" | "base_price"> &
      Partial<Omit<Coffee, "id" | "name" | "base_price">>
  ) => {
    try {
      const response = await api.post<Coffee>("/coffee", coffee);
      return response.data;
    } catch (error) {
      console.error("Failed to create coffee", error);
      return null;
    }
  },

  
  updateCoffee: async (
    id: string,
    coffee: Partial<Omit<Coffee, "id">>
  ) => {
    try {
      const response = await api.patch<Coffee>(`/coffee/${id}`, coffee);
      return response.data;
    } catch (error) {
      console.error("Failed to update coffee", error);
      return null;
    }
  },


  deleteCoffee: async (id: string) => {
    try {
      const response = await api.delete<{ message: string }>(
        `/coffee/${id}`
      );
      return response.data;
    } catch (error) {
      console.error("Failed to delete coffee", error);
      return null;
    }
  },
};

export default coffeeApi;
