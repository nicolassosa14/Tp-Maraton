import { Atleta } from 'src/atleta/entities/atleta.entity';
import {Entity, PrimaryGeneratedColumn, Column, Unique, OneToMany} from 'typeorm';


@Entity()
@Unique(['id'])
export class Ciudad {
    @PrimaryGeneratedColumn()
    readonly id: number;
    
    @Column()
    private readonly nombre: string;

    @OneToMany(() => Atleta, (atleta) => atleta.ciudadId)
    atletas: Atleta[];

    constructor(nombre:string){
        this.nombre = nombre;
    }

    getNombre(): string {
        return this.nombre;
    }
}
