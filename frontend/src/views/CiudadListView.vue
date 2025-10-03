<script setup>

import { useGetData } from '@/composables/getData';
import { useDeleteData } from "@/composables/deleteData";


const { data: ciudades, loading: loadingCities, error: errorCities, getData: getCiudades } = useGetData();

const linkciudad = 'http://localhost:3000/ciudades'

getCiudades(linkciudad)

const { deleteData } = useDeleteData();


const handleDelete = async (id) => {
    const success = await deleteData(url, id);
    if (success) {
        getData(url);
    }
}
</script>

<template>
    <div class="container mt-5">
        <h1 class="text-center mb-4 text-light">Lista de Ciudades</h1>
        <div class="d-flex justify-content-end mb-3">
            <RouterLink class="btn btn-primary" to="/ciudadform">Ingresar Nueva Ciudad</RouterLink>
        </div>
        <div v-if="loadingCities" class="text-center text-light">Cargando Ciudades...</div>
        <div v-else-if="error" class="text-center text-danger">Error al cargar: {{ error }}</div>
        <div v-else-if="!ciudades || ciudades.length === 0" class="text-center">
            <h2 class="text-light">No hay Ciudades</h2>
        </div>
        <div v-else class="row">
            <div class="col-md-4 mb-3" v-for="(ciudad, index) in ciudades" :key="index">
                <div class="card h-100">
                    <div class="card-body text-center text-light">
                        <h5 class="card-title">{{ ciudad.nombre }}</h5>
                    </div>
                    <div class="card-footer d-flex justify-content-center">
                        <RouterLink class="btn btn-success me-2" :to="`/ciudadform/${ciudad.id}`">Editar</RouterLink>
                        <a @click="handleDelete(ciudad.id)" class="btn btn-danger">Eliminar</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>