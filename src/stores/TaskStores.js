import { defineStore } from "pinia";

export const useTaskStore = defineStore("taskStore", {
  state: () => ({
    tasks: [],
    name: "Pinia Task Store",
    isLoading: false,
  }),
  getters: {
    favs() {
      return this.tasks.filter((task) => task.isFav);
    },
    notFavs() {
      return this.tasks.filter((task) => !task.isFav);
    },
    favCount() {
      return this.tasks.reduce((count, favCountV) => {
        return favCountV.isFav ? count + 1 : count;
      }, 0); // 0 represents the initial value for count parameter
    },
    notFavCount() {
      return this.tasks.reduce((count, notFavCountV) => {
        return !notFavCountV.isFav ? count + 1 : count;
      }, 0); // 0 represents the initial value for count parameter
    },
    totalTasks: (state) => {
      return state.tasks.length;
    },
  },
  actions: {
    async getTasks() {
      this.isLoading = true; // Set loading state to true
      const res = await fetch("http://localhost:3000/tasks");
      const data = await res.json();
      this.tasks = data; // Update the store's tasks with fetched data
      this.isLoading = false; // Set loading state to false after fetching
    },
    async addTask(newTask) {
      this.tasks.push(newTask);
      const res = await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTask),
      });
      if (res.error) {
        // throw new Error("Failed to add task");
        console.log("Failed to add task:", res.error);
      }
    },
    async removeTask(taskId) {
      this.tasks = this.tasks.filter((deleteTask) => deleteTask.id !== taskId);
      const res = await fetch("http://localhost:3000/tasks/" + taskId, {
        method: "DELETE",
      });
      if (res.error) {
        // throw new Error("Failed to remove task");
        console.log("Failed to remove task:", res.error);
      }
    },
    async toggleFav(taskId) {
      const taskFavList = this.tasks.find((taskFav) => taskFav.id === taskId);
      if (taskFavList) {
        taskFavList.isFav = !taskFavList.isFav;
      }
      const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isFav: taskFavList.isFav }),
      });
      if (res.error) {
        // throw new Error("Failed to toggle favorite status");
        console.log("Failed to toggle favorite status:", res.error);
      }
    },
    // editTask(taskId, updatedTitle) {
    //   const task = this.tasks.find((task) => task.id === taskId);
    //   if (task) {
    //     task.title = updatedTitle;
    //   }
    // },
  },
});

// // src/stores/TaskStores.js (Modified addTask)
// import { defineStore } from "pinia";

// export const useTaskStore = defineStore("taskStore", {
//   state: () => ({
//     tasks: [],
//     name: "Pinia Task Store",
//     isLoading: false,
//     error: null,
//   }),
//   getters: {
//     favs() {
//       return this.tasks.filter((task) => task.isFav);
//     },
//     notFavs() {
//       return this.tasks.filter((task) => !task.isFav);
//     },
//     favCount() {
//       return this.tasks.reduce((count, favCountV) => {
//         return favCountV.isFav ? count + 1 : count;
//       }, 0);
//     },
//     notFavCount() {
//       return this.tasks.reduce((count, notFavCountV) => {
//         return !notFavCountV.isFav ? count + 1 : count;
//       }, 0);
//     },
//     totalTasks: (state) => {
//       return state.tasks.length;
//     },
//   },
//   actions: {
//     async getTasks() {
//       this.isLoading = true;
//       this.error = null;
//       try {
//         const res = await fetch("http://localhost:3000/tasks");
//         if (!res.ok) {
//           throw new Error(
//             `Failed to fetch tasks: ${res.status} ${res.statusText}`
//           );
//         }
//         const data = await res.json();
//         this.tasks = data;
//       } catch (err) {
//         console.error("Error fetching tasks:", err);
//         this.error = "Could not fetch tasks. Please try again.";
//       } finally {
//         this.isLoading = false;
//       }
//     },

//     async addTask(taskToAdd) {
//       // Renamed parameter for clarity
//       this.error = null;

//       try {
//         const res = await fetch("http://localhost:3000/tasks", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(taskToAdd), // Send task without client-generated ID
//         });

//         if (!res.ok) {
//           throw new Error(
//             `Failed to add task: ${res.status} ${res.statusText}`
//           );
//         }

//         // IMPORTANT: Get the task with the server-generated ID from the response
//         const addedTask = await res.json();
//         this.tasks.push(addedTask); // Add the task with the correct server-generated ID
//         // Note: If using optimistic UI, you might add a temporary task first, then replace it.
//         // For simplicity here, we're waiting for the server response before adding to local state.
//         // If you want optimistic UI, you'd push taskToAdd first, then find and replace with addedTask.
//         // Let's go with a slightly more pessimistic approach for addTask for robustness
//         // or a two-step optimistic: push, wait for ID, update ID.
//         // For now, let's just push AFTER successful response.
//       } catch (err) {
//         console.error("Error adding task:", err);
//         this.error = "Could not add task. Please try again.";
//       }
//     },

//     async removeTask(taskId) {
//       // Store the task to be removed for potential rollback
//       const originalTasks = [...this.tasks];
//       // Optimistic update: Remove from local state (temporarily)
//       this.tasks = this.tasks.filter((deleteTask) => deleteTask.id !== taskId);
//       this.error = null;

//       try {
//         const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
//           method: "DELETE",
//         });

//         if (!res.ok) {
//           // If server error, rollback local state
//           this.tasks = originalTasks;
//           throw new Error(
//             `Failed to remove task: ${res.status} ${res.statusText}`
//           );
//         }
//         // If successful, no rollback needed, local state is already updated correctly
//       } catch (err) {
//         console.error("Error removing task:", err);
//         this.error = "Could not remove task. Please try again.";
//         // Rollback on error
//         this.tasks = originalTasks;
//       }
//     },

//     async toggleFav(taskId) {
//       const task = this.tasks.find((t) => t.id === taskId);
//       if (!task) return;

//       const originalIsFav = task.isFav; // Store original state for rollback

//       // Optimistic update: Toggle locally
//       task.isFav = !task.isFav;
//       this.error = null;

//       try {
//         const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ isFav: task.isFav }),
//         });

//         if (!res.ok) {
//           // If server error, rollback local state
//           task.isFav = originalIsFav;
//           throw new Error(
//             `Failed to toggle favorite status: ${res.status} ${res.statusText}`
//           );
//         }
//       } catch (err) {
//         console.error("Error toggling favorite status:", err);
//         this.error = "Could not toggle favorite status. Please try again.";
//         // Rollback on error
//         task.isFav = originalIsFav;
//       }
//     },

//     async updateTaskTitle(taskId, newTitle) {
//       const task = this.tasks.find((t) => t.id === taskId);
//       if (!task) return;

//       const originalTitle = task.title; // Store original for rollback
//       task.title = newTitle; // Optimistic update

//       try {
//         const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ title: newTitle }),
//         });

//         if (!res.ok) {
//           task.title = originalTitle; // Rollback
//           throw new Error(
//             `Failed to update task title: ${res.status} ${res.statusText}`
//           );
//         }
//       } catch (err) {
//         console.error("Error updating task title:", err);
//         this.error = "Could not update task title. Please try again.";
//         task.title = originalTitle; // Rollback
//       }
//     },
//   },
// });

// import { defineStore } from "pinia";

// export const useTaskStore = defineStore("taskStore", {
//   state: () => ({
//     tasks: [],
//     name: "Pinia Task Store",
//     isLoading: false,
//     error: null, // Add an error state for better feedback
//   }),
//   getters: {
//     favs() {
//       return this.tasks.filter((task) => task.isFav);
//     },
//     notFavs() {
//       return this.tasks.filter((task) => !task.isFav);
//     },
//     favCount() {
//       return this.tasks.reduce((count, favCountV) => {
//         return favCountV.isFav ? count + 1 : count;
//       }, 0);
//     },
//     notFavCount() {
//       return this.tasks.reduce((count, notFavCountV) => {
//         return !notFavCountV.isFav ? count + 1 : count;
//       }, 0);
//     },
//     totalTasks: (state) => {
//       return state.tasks.length;
//     },
//   },
//   actions: {
//     async getTasks() {
//       this.isLoading = true;
//       this.error = null; // Clear previous errors
//       try {
//         const res = await fetch("http://localhost:3000/tasks");
//         if (!res.ok) {
//           // Check for HTTP errors (e.g., 404, 500)
//           throw new Error(
//             `Failed to fetch tasks: ${res.status} ${res.statusText}`
//           );
//         }
//         const data = await res.json();
//         this.tasks = data;
//       } catch (err) {
//         console.error("Error fetching tasks:", err);
//         this.error = "Could not fetch tasks. Please try again.";
//       } finally {
//         this.isLoading = false;
//       }
//     },

//     async addTask(newTask) {
//       // Optimistic update: Add to local state first
//       this.tasks.push(newTask);
//       this.error = null;

//       try {
//         const res = await fetch("http://localhost:3000/tasks", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(newTask),
//         });

//         if (!res.ok) {
//           // If the server response indicates an error, revert local change
//           this.tasks = this.tasks.filter((task) => task.id !== newTask.id);
//           throw new Error(
//             `Failed to add task: ${res.status} ${res.statusText}`
//           );
//         }
//         // If successful, no further action needed for optimistic update
//         // You might fetch the created task from the response if the server assigns the ID
//         // const addedTask = await res.json();
//         // // If server assigns ID, replace the placeholder ID in local state
//         // const index = this.tasks.findIndex(t => t.id === newTask.id);
//         // if (index !== -1) {
//         //   this.tasks[index] = addedTask;
//         // }
//       } catch (err) {
//         console.error("Error adding task:", err);
//         this.error = "Could not add task. Please try again.";
//         // Rollback on error for optimistic update
//         this.tasks = this.tasks.filter((task) => task.id !== newTask.id);
//       }
//     },

//     async removeTask(taskId) {
//       // Store the task to be removed for potential rollback
//       const originalTasks = [...this.tasks]; // Shallow copy
//       const removedTask = this.tasks.find((t) => t.id === taskId);

//       // Optimistic update: Remove from local state
//       this.tasks = this.tasks.filter((deleteTask) => deleteTask.id !== taskId);
//       this.error = null;

//       try {
//         const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
//           method: "DELETE",
//         });

//         if (!res.ok) {
//           // If server error, rollback local state
//           this.tasks = originalTasks;
//           throw new Error(
//             `Failed to remove task: ${res.status} ${res.statusText}`
//           );
//         }
//       } catch (err) {
//         console.error("Error removing task:", err);
//         this.error = "Could not remove task. Please try again.";
//         // Rollback on error
//         this.tasks = originalTasks; // Revert to original tasks
//       }
//     },

//     async toggleFav(taskId) {
//       const task = this.tasks.find((t) => t.id === taskId);
//       if (!task) return;

//       const originalIsFav = task.isFav; // Store original state for rollback

//       // Optimistic update: Toggle locally
//       task.isFav = !task.isFav;
//       this.error = null;

//       try {
//         const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ isFav: task.isFav }),
//         });

//         if (!res.ok) {
//           // If server error, rollback local state
//           task.isFav = originalIsFav;
//           throw new Error(
//             `Failed to toggle favorite status: ${res.status} ${res.statusText}`
//           );
//         }
//       } catch (err) {
//         console.error("Error toggling favorite status:", err);
//         this.error = "Could not toggle favorite status. Please try again.";
//         // Rollback on error
//         task.isFav = originalIsFav;
//       }
//     },

//     // Add this back for editing task title (as discussed previously)
//     async updateTaskTitle(taskId, newTitle) {
//       const task = this.tasks.find((t) => t.id === taskId);
//       if (!task) return;

//       const originalTitle = task.title; // Store original for rollback
//       task.title = newTitle; // Optimistic update

//       try {
//         const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ title: newTitle }),
//         });

//         if (!res.ok) {
//           task.title = originalTitle; // Rollback
//           throw new Error(
//             `Failed to update task title: ${res.status} ${res.statusText}`
//           );
//         }
//       } catch (err) {
//         console.error("Error updating task title:", err);
//         this.error = "Could not update task title. Please try again.";
//         task.title = originalTitle; // Rollback
//       }
//     },
//   },
// });
