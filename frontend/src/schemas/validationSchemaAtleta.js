import * as yup from 'yup'

export const schema = yup.object({
    nombre: yup.string().required('El Nombre es requerido').min(5,'La cantidad minima es 5'),
    dni: yup.number().required('El Dni es requerido').min(6,'La cantidad de caracteres minimos es 6'),
    hora: yup.number().required('La hora es requerida').min(0),
    minuto: yup.number().required('Los minutos son requeridos').min(0),
    segundo: yup.number().required('Los segundos son requeridos').min(1, 'Minimo 1 segundo'),
    posicion: yup.number().required('La posicion es requerida').positive(),
    ciudadId: yup.number().required('La ciudad es requerida').positive()
})