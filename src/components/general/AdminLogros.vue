<template>
  <div class="mt-2 pb-2 h-[90%] flex items-center w-auto lg:px-2">
    <div class="bg-white rounded h-full border border-gray-300 w-full">
      <p class="text-gray-500 mt-12 text-center font-semibold text-lg">
        Migración de Logros Académicos
      </p>
      <div class="grid grid-cols-2 gap-2 mt-6">
        <Selector_Generico
          @updateSelected="getOptionsSelected"
          :options="lectivos"
          title="Año Lectivo Origen"
        />
        <Selector_Generico
          @updateSelected="getOptionsSelected"
          :options="lectivos"
          title="Año Lectivo Destino"
        />
        <Selector_Generico
          @updateSelected="getOptionsSelected"
          :options="sedes"
          title="Sede De Origen"
        />
        <Selector_Generico
          @updateSelected="getOptionsSelected"
          :options="sedes"
          title="Sede De Destino"
        />
      </div>
      <div class="w-full mt-12 flex flex-col items-center justify-center">
        <button
          class="mx-auto mt-3 h-10 shadow-md w-72 shadow-indigo-500 rounded bg-indigo-800 text-gray-50 px-2 font-bold"
          @click="handleMigration"
        >
          Iniciar Migracion
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, toRaw } from "vue";

import Selector_Generico from "../framework/Selector_generico.vue";
import SedeController from "@/controllers/Sede.js";
import LectivoController from "@/controllers/Lectivo.js";
import AdminController from "@/controllers/Admin.js";
import Utilities from "@/utilities/index.js";

const lectivos = reactive([{ option: "Seleccione un año lectivo", id: null }]);
const sedes = reactive([{ option: "Seleccione una sede", id: null }]);

const optionsSelected = reactive({
  lectivo_id: {
    source: null,
    destination: null,
  },
  sede_id: {
    source: null,
    destination: null,
  },
});

async function handleMigration() {
  if (
    optionsSelected.lectivo_id.source === null ||
    optionsSelected.lectivo_id.destination === null ||
    optionsSelected.sede_id.source === null ||
    optionsSelected.sede_id.destination === null
  ) {
    Utilities.show_error("Por favor, seleccione todos los campos");
    return;
  }

  const result = await AdminController.update_logros(toRaw(optionsSelected));

  if (result.status) {
    Utilities.show_save("Migración de logros exitosa");
  } else {
    console.log("Error en la migración");
  }
}

function getOptionsSelected(selected) {
  if (selected.title === "Año Lectivo Origen") {
    optionsSelected.lectivo_id.source = selected.id;
  } else if (selected.title === "Año Lectivo Destino") {
    optionsSelected.lectivo_id.destination = selected.id;
  } else if (selected.title === "Sede De Origen") {
    optionsSelected.sede_id.source = selected.id;
  } else if (selected.title === "Sede De Destino") {
    optionsSelected.sede_id.destination = selected.id;
  }
}

onMounted(async () => {
  const resSedes = await SedeController.index();
  if (resSedes.status && resSedes.sedes) {
    resSedes.sedes.forEach((sede) =>
      sedes.push({ option: sede.nombre, id: sede.sede_id })
    );
  }
  const resLectivos = await LectivoController.index();
  if (resLectivos.status && resLectivos.lectivos) {
    resLectivos.lectivos.forEach((lectivo) =>
      lectivos.push({ option: lectivo.numero, id: lectivo.lectivo_id })
    );
  }
});
</script>
