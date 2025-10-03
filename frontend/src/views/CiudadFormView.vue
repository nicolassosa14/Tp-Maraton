<template>
    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="card">
                    <div class="card-header text-light">
                        <h1 v-if="!isEdit" class="text-center">Registro de Ciudades</h1>
                        <h1 v-else class="text-center">Editar Ciudad</h1>
                    </div>
                    <div class="card-body ">
                        <div v-if="loadingCities" class="text-center text-light">Cargando ciudades...</div>
                        <div v-else-if="errorCities" class="text-center text-danger">Error al cargar ciudades.</div>
                        <Form v-else :validation-schema="schema" @submit="onSubmit">
                            <div class="mb-3">
                                <label for="nombre" class="form-label text-light">Ciudad</label>
                                <Field type="text" name="nombre" id="nombre" class="form-control"
                                    placeholder="Ingrese el nombre" v-model="nombreRef" />
                                <ErrorMessage name="nombre" class="text-danger" />
                            </div>
                            <div class="d-grid gap-2">
                                <button v-if="!isEdit" type="submit" class="btn btn-primary">Crear Ciudad</button>
                                <button v-else type="submit" class="btn btn-primary">Editar Ciudad</button>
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
import { schema } from '@/schemas/validationSchemaCiudad';
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostData } from '@/composables/postData';
import { usePutData } from '@/composables/putData';
import { useGetData } from '@/composables/getData';

const { PostData } = usePostData();
const { putData } = usePutData();
const { data: ciudades, loading: loadingCiudades, error: errorCiudades, getData: getCiudades } = useGetData();

const route = useRoute();
const router = useRouter();

const isEdit = ref(false);

const nombreRef = ref('');

const linkciudad = 'http://localhost:3000/ciudades'

const onSubmit = async () => {
    const ciudadinfo = {
        nombre: nombreRef.value,
    };

    let success = false;
    if (isEdit.value) {
        success = await putData(`${linkciudad}/`, route.params.id, ciudadinfo);
    } else {
        success = await PostData(linkciudad, ciudadinfo);
    }

    if (success) {
        router.push('/ciudades');
    }
}

onMounted(async () => {
    if (route.params.id) {
        isEdit.value = true;

        await getCiudades(`${linkciudad}/${route.params.id}`)

        if (ciudades.value) {
            nombreRef.value = ciudades.value.nombre;
        }
    }
});

</script>

<style scoped>
.card {
    margin-top: 2rem;
}
</style>