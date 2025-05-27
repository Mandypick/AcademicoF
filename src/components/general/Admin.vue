<template>
  <div
    :class="['mt-2 h-[90%] pb-2 flex w-auto lg:px-2', { hidden: showLogros }]"
  >
    <div
      class="rounded border border-gray-300 h-full w-full flex flex-col items-center justify-center"
    >
      <div class="bg-white rounded border border-gray-300 h-[80%] w-[80%]">
        <p class="text-gray-500 mt-12 text-center font-semibold text-lg">
          Administrar Academic
        </p>
        <div class="w-full h-64 flex flex-col items-center justify-center">
          <form
            @submit.prevent="handleSubmit"
            class="flex w-96 flex-col text-gray-500 items-center justify-center gap-6"
          >
            <label for="">Ingrese la contrasena de administrador</label>
            <input
              type="password"
              v-model="password"
              class="w-full border-gray-300 rounded"
            />
            <p :class="['text-red-500 text-sm', { hidden: !showError }]">
              La contraseña de administrador es incorrecta
            </p>
            <button
              class="mx-auto mt-3 h-10 shadow-md w-full shadow-indigo-500 rounded float-right bg-indigo-800 text-gray-50 px-2 font-bold"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
  <div :class="['h-[90%]', { hidden: !showLogros }]">
    <AdminLogros />
  </div>
</template>

<script setup>
import { ref } from "vue";
import Controller from "@/controllers/Admin";
import AdminLogros from "./AdminLogros.vue";

const password = ref("");
const showError = ref(false);
const showLogros = ref(false);

const handleSubmit = async () => {
  console.log("Contraseña ingresada:", password.value);
  const res = await Controller.login_admin(password.value);
  if (res.status === true) {
    showError.value = false;
    showLogros.value = true;
    console.log("shown logros");
  } else {
    console.log("contraseña incorrecta");
    showError.value = true;
  }
};
</script>
