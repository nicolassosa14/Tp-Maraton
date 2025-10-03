<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <h1 v-if="!isEdit" class="text-center text-light">Registro de Atletas</h1>
            <h1 v-else class="text-center text-light">Editar Atleta</h1>
          </div>
          <div class="card-body">
            <div v-if="loadingCities" class="text-center text-light">Cargando ciudades...</div>
            <div v-else-if="errorCities" class="text-center text-danger">Error al cargar ciudades.</div>
            <div v-else-if="isEdit && loadingAtleta" class="text-center text-light">Cargando datos del atleta...</div>
            <div v-else-if="isEdit && errorAtleta" class="text-center text-danger">Error al cargar datos del atleta.</div>
            <Form v-else :validation-schema="schema" @submit="onSubmit">
              <div class="mb-3">
                <label for="nombre" class="form-label text-light">Nombre</label>
                <Field type="text" name="nombre" id="nombre" class="form-control text-light"
                  placeholder="Ingrese el nombre" v-model="nombreRef" />
                <ErrorMessage name="nombre" class="text-danger" />
              </div>
              <div class="mb-3">
                <label for="dni" class="text-light form-label">Dni</label>
                <Field type="number" name="dni" id="dni" class="form-control"
                  placeholder="Ingrese el dni" v-model="dniRef" />
                <ErrorMessage name="dni" class="text-danger" />
              </div>
              <div class="mb-3">
                <label for="hora" class="text-light form-label">Horas</label>
                <Field type="number" name="hora" id="hora" class="form-control"
                  placeholder="Ingrese la hora" v-model="horaRef" />
                <ErrorMessage name="hora" class="text-danger" />
              </div>
              <div class="mb-3">
                <label for="minuto" class="text-light form-label">Minutos</label>
                <Field type="number" name="minuto" id="minuto" class="form-control"
                  placeholder="Ingrese los minutos" v-model="minutosRef" />
                <ErrorMessage name="minuto" class="text-danger" />
              </div>
              <div class="mb-3">
                <label for="segundo" class="text-light form-label">Segundos</label>
                <Field type="number" name="segundo" id="segundo" class="form-control"
                  placeholder="Ingrese los segundos" v-model="segundosRef" />
                <ErrorMessage name="segundo" class="text-danger" />
              </div>
              <div class="mb-3">
                <label for="posicion" class="text-light form-label">Posición</label>
                <Field type="number" name="posicion" id="posicion" class="form-control"
                  placeholder="Ingrese la posicion" v-model="posicionRef" />
                <ErrorMessage name="posicion" class="text-danger" />
              </div>
              <div class="mb-3">
                <label for="ciudadId" class="text-light form-label">Ciudad</label>
                <Field as="select" name="ciudadId" id="ciudadId" class="form-select" v-model="ciudadIdRef">
                  <option value="" disabled>Seleccione una ciudad</option>
                  <option v-for="ciudad in cities" :key="ciudad.id" :value="ciudad.id">{{ ciudad.nombre }}</option>
                </Field>
                <ErrorMessage name="ciudadId" class="text-danger" />
              </div>
              <div class="d-grid gap-2">
                <button v-if="!isEdit" type="submit" class="btn btn-primary">Crear Atleta</button>
                <button v-else type="submit" class="btn btn-primary">Editar Atleta</button>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Form, Field, ErrorMessage } from 'vee-validate';
import { schema } from '@/schemas/validationSchemaAtleta';
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostData } from '@/composables/postData';
import { usePutData } from '@/composables/putData';
import { useGetData } from '@/composables/getData';

const { PostData } = usePostData();
const { putData } = usePutData();
const { data: cities, loading: loadingCities, error: errorCities, getData: getCities } = useGetData();
const { data: atletaData, loading: loadingAtleta, error: errorAtleta, getData: getAtleta } = useGetData();

const route = useRoute();
const router = useRouter();

const isEdit = ref(false);

const nombreRef = ref('');
const dniRef = ref(0);
const horaRef = ref(0);
const minutosRef = ref(0);
const segundosRef = ref(0);
const posicionRef = ref(0);
const ciudadIdRef = ref('');

const linkciudad = 'http://localhost:3000/ciudades'
const linkatletas = 'http://localhost:3000/atletas'

onMounted(async () => {
    await getCities(linkciudad);
    if (route.params.id) {
        isEdit.value = true;
        await getAtleta(`${linkatletas}/${route.params.id}`);
        if (atletaData.value) {
            nombreRef.value = atletaData.value.nombre;
            dniRef.value = atletaData.value.dni;
            posicionRef.value = atletaData.value.posicion;
            ciudadIdRef.value = atletaData.value.ciudadId.id;

            const totalSeconds = atletaData.value.tiempo;
            horaRef.value = Math.floor(totalSeconds / 3600);
            minutosRef.value = Math.floor((totalSeconds % 3600) / 60);
            segundosRef.value = totalSeconds % 60;
        }
    }
});

const onSubmit = async () => {
    const atletainfo = {
        nombre: nombreRef.value,
        dni: dniRef.value,
        tiempo: horaRef.value * 3600 + minutosRef.value * 60 + segundosRef.value,
        posicion: posicionRef.value,
        ciudadId: ciudadIdRef.value
    };

    let success = false;
    if (isEdit.value) {
        success = await putData(`${linkatletas}/`, route.params.id, atletainfo);
    } else {
        success = await PostData(linkatletas, atletainfo);
    }

    if (success) {
        router.push('/atletas');
    }
}
</script>

<style scoped>
.card {
  margin-top: 2rem;
}
</style>