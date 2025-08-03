<template>
  <main>
    <header>
      <img src="/src/assets/pinia-logo.svg" alt="Pinia Logo" />
      <h1>{{ taskStore.name }}</h1>
    </header>

    <!-- Task Form -->
    <div class="new-task-form">
      <TaskForm />
    </div>

    <!-- Navigation for filtering tasks -->
    <nav class="filter">
      <button @click="filteredTasks = 'all'">All Tasks</button>
      <button @click="filteredTasks = 'favs'">Favorite Tasks</button>
      <button @click="filteredTasks = 'notFavs'">Not Favorite Tasks</button>
    </nav>

    <!-- Loading Indicator -->
    <div v-if="taskStore.isLoading" class="loading">
      <p>Loading tasks...</p>
    </div>
    <div class="loading" v-if="!taskStore.tasks.length">
      <p>No tasks available.</p>
    </div>
    <!-- Task List -->
    <div class="task-list" v-if="filteredTasks === 'all'">
      <h4>All Tasks: {{ taskStore.totalTasks }}</h4>

      <div v-for="task in taskStore.tasks" :key="task.id">
        <TaskDetailsList :taskTDL="task" />
      </div>
    </div>
    <div class="task-list" v-if="filteredTasks === 'favs'">
      <h4>Favorite Tasks: {{ taskStore.favCount }}</h4>

      <!-- Display favorite tasks -->
      <div v-for="task in taskStore.favs" :key="task.id">
        <TaskDetailsList :taskTDL="task" />
      </div>
    </div>
    <div class="task-list" v-if="filteredTasks === 'notFavs'">
      <h4>Not Favorite Tasks: {{ taskStore.notFavCount }}</h4>
      <!-- Display not favorite tasks -->
      <div v-for="task in taskStore.notFavs" :key="task.id">
        <TaskDetailsList :taskTDL="task" />
      </div>
    </div>
  </main>
</template>

<script>
import { ref } from "vue";
import { useTaskStore } from "./stores/TaskStores";
import TaskDetailsList from "./components/TaskDetailsList.vue";
import TaskForm from "./components/TaskForm.vue";

export default {
  components: {
    TaskDetailsList,
    TaskForm,
  },
  setup() {
    // This is where you can set up your component logic
    const taskStore = useTaskStore();

    taskStore
      .getTasks()
      .then(() => {
        console.log("Tasks fetched successfully");
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      });
    const filteredTasks = ref("all");
    return {
      taskStore,
      filteredTasks,
    };
  },
};
</script>
