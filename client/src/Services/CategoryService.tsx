import axios from "axios";
import { Category } from "../helpers/declarations";

const BASE_URL = "http://localhost:8083/Api/Category/";

export const AllCategorys = async (): Promise<Category[]> => {
  const res = await axios.get<Category[]>(BASE_URL + "GetAllCategorys");
  return res.data;
};

export const CreateCategory = async (data: {
  name: string;
  description?: string;
}): Promise<Category> => {
  const res = await axios.post<Category>(BASE_URL + "CreateCategory", {
    name: data.name,
    description: data.description ?? "",
  });
  return res.data;
};

export const updateCategory = async (
  id: number,
  data: { name: string; description?: string }
): Promise<Category> => {
  const res = await axios.put<Category>(
    BASE_URL + `UpdateCategory/${id}`,
    {
      name: data.name,
      description: data.description ?? "",
    }
  );
  return res.data;
};
