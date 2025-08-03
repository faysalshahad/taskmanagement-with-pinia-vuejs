<template>
  <form @submit.prevent="handleSubmit" class="task-form">
    <h5>Add New Task</h5>
    <br />

    <input type="text" placeholder="Task Title" v-model="taskTitle" />

    <button>Add Task</button>
  </form>
</template>

<script>
import { ref } from "vue";
import { useTaskStore } from "../stores/TaskStores";
export default {
  setup() {
    const taskStore = useTaskStore();

    const taskTitle = ref("");

    const handleSubmit = () => {
      if (taskTitle.value.trim() === "") {
        alert("Task title cannot be empty");
        return;
      }
      taskStore.addTask({
        //id: Date.now(),
        title: taskTitle.value,
        isFav: false,
      });
      taskTitle.value = "";
    };

    return {
      taskTitle,
      handleSubmit,
    };
  },
};
</script>
