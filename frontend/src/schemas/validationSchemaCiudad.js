import * as yup from 'yup'

export const schema = yup.object({
    nombre: yup.string().required('El Nombre es requerido').min(5,'La cantidad minima es 5'),
})