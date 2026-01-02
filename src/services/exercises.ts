import { ExcersiceType } from "../types";

const mainUrl = "http://localhost:5000";

export const getExercises = async () => {
  try {
    const response = await fetch(mainUrl + "/exercises");
    if (!response) {
      throw new Error("Network response was not ok");
    }
    const data: { exercises: ExcersiceType[] } = await response.json();
    return data;
  } catch (error) {
    console.log("Error fetching exercises:", error);
    throw error;
  }
};

export const createExercise = async (data: ExcersiceType) => {
  try {
    const response = await fetch(mainUrl + "/exercises/createExercise", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.message || "Network response was not ok");
    }
  } catch (err) {
    console.log("Error creating exercise:", err);
    throw err;
  }
};

export const updateExercise = async (data: ExcersiceType) => {
  try {
    await fetch(mainUrl + "/exercises/updateExercise", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch (err) {
    console.log("Error updating exercise:", err);
    throw err;
  }
};

export const deleteExercise = async (id: number) => {
  try {
    const response = await fetch(mainUrl + `/exercises/deleteExercise/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  } catch (err) {
    console.log("Error deleting exercise:", err);
    throw err;
  }
};
