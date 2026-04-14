import { Cancha } from "src/cancha/entities/cancha.entity";
import { Tiene } from "src/tiene/entities/tiene.entity";
import { Column, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Disciplina {

    @PrimaryGeneratedColumn()
    idDiciplina: number;

    @Column()
    nombre: string;

    @OneToMany(() => Tiene, (tiene) => tiene.disciplina)
    canchas: Tiene[];

    /*@ManyToMany(() => Cancha, (cancha) => cancha.disciplina)
    cancha: Cancha[];*/
}
