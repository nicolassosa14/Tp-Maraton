import { Entity, PrimaryGeneratedColumn, Column, Unique, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import {} from 'class-validator'
import { Ciudad } from 'src/ciudad/entities/ciudad.entity';

@Entity()
@Unique(['dni'])
export class Atleta {
    @PrimaryGeneratedColumn()
    readonly id: number;
    @Column()
    readonly dni :number; 
    @Column()
    readonly nombre :string
    @Column()
    readonly tiempo :number
    @Column()
    readonly posicion : number 
    @Column()
    @ManyToOne(() => Ciudad, (ciudad) => ciudad.atletas, { eager: true })
    @JoinColumn({ name: 'ciudadId' }) // 👈 nombre de la FK en la tabla
    readonly ciudadId : number 


    constructor(dni:number, nombre:string, tiempo:number, posicion:number, ciudadId:number){
        this.dni = dni;
        this.nombre = nombre;
        this.tiempo = tiempo;
        this.posicion = posicion;
        this.ciudadId = ciudadId;
    }
}
