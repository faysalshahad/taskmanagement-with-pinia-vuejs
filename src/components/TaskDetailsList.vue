<template>
  <div class="task">
    <h3>(ID: {{ taskTDL.id }}) - {{ taskTDL.title }}</h3>
    <div class="icons">
      <i class="material-icons" @click="taskStore.removeTask(taskTDL.id)"
        >delete</i
      >
    
      <i
        class="material-icons"
        :class="{ active: taskTDL.isFav }"
        @click="taskStore.toggleFav(taskTDL.id)"
        >favorite</i
      >
    </div>
  </div>
</template>

<script>
import { useTaskStore } from "../stores/TaskStores";
export default {
  props: {
    taskTDL: {
      type: Object,
      required: true,
    },
  },
  setup() {
    const taskStore = useTaskStore();
    return {
      taskStore,
    };
  },
};
</script>
