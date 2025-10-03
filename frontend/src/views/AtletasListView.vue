<script setup>
import { RouterLink } from "vue-router";
import { useGetData } from '@/composables/getData';
import { useDeleteData } from "@/composables/deleteData";
import { ref, computed } from 'vue';

const { data: atletas, loading, error, getData } = useGetData();
const { deleteData } = useDeleteData();

const url = 'http://localhost:3000/atletas/'

const searchQuery = ref('');

const AtletasFiltrados = computed(() => {
  if (!atletas.value) return [];
  if (!searchQuery.value) {
    return atletas.value;
  }
  return atletas.value.filter(atleta =>
    atleta.ciudadId.nombre.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const handleDelete = async (id) => {
    const success = await deleteData(url, id);
    if (success) {
        getData(url);
    }
}

getData(url);

</script>

<template>
    <div class="container mt-5">
        <h1 class="text-center mb-4 text-light">Lista de Atletas</h1>
        <div class="d-flex justify-content-between mb-3">
            <input type="text" v-model="searchQuery" class="form-control w-50" placeholder="Buscar por ciudad...">
            <RouterLink class="btn btn-primary" to="/atletaform">Ingresar Nuevo Atleta</RouterLink>
        </div>
        <div v-if="loading" class="text-center text-light">Cargando...</div>
        <div v-else-if="error" class="text-center text-danger">
            Error: {{ error.message }}
        </div>
        <div v-else-if="!AtletasFiltrados || AtletasFiltrados.length === 0" class="text-center">
            <h2 class="text-light">No se encontraron atletas</h2>
        </div>
        <div v-else class="row">
            <div class="col-md-4 mb-3 " v-for="(atleta, index) in AtletasFiltrados" :key="index">
                <div class="card h-100">
                    <div class="card-body text-light">
                        <h3 class="card-title">{{ atleta.nombre }}</h3>
                        <p class="card-text">Dni: {{ atleta.dni }}</p>
                        <p class="card-text">Ciudad: {{ atleta.ciudadId.nombre }}</p>
                        <p class="card-text">Tiempo:
                            {{ Math.floor(atleta.tiempo / 3600) }}h
                            {{ Math.floor((atleta.tiempo % 3600) / 60) }}m
                            {{ atleta.tiempo % 60 }}s
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-end">
                        <RouterLink class="btn btn-success me-2" :to="`/atletaform/${atleta.id}`">Editar</RouterLink>
                        <a @click="handleDelete(atleta.id)" class="btn btn-danger">Eliminar</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>