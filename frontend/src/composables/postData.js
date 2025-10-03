import { ref } from "vue";
import axios from "axios";

export const usePostData = () => {
    const data = ref(null);
    const loading = ref(true);
    const errorpost = ref(null);

    const PostData = async (url, info) => {
        if (!confirm(`¿Estás seguro de que quieres agregar?`)) {
            return false;
        }
        loading.value = true;
        try {
            const res = await axios.post(`${url}`, info);
            alert("agregado con éxito.");
            return true;
        } catch (e) {
            errorpost.value = e;
            alert("Error al agregar.");
            return false;
        } finally {
            loading.value = false;
        }
    };

    return {
        PostData,
        loading,
        errorpost,
        data
    };
};