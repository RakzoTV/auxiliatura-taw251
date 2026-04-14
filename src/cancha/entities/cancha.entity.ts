import { Disciplina } from "src/disciplina/entities/disciplina.entity";
import { Tiene } from "src/tiene/entities/tiene.entity";
import { Column, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Cancha {
    @PrimaryGeneratedColumn()
    idCancha: number;

    @Column()
    nombre: string;

    @OneToMany(() => Tiene, (tiene) => tiene.cancha)
    disciplinas : Tiene[];

    /*
    @ManyToMany(() => Disciplina, (disciplina) => disciplina.cancha, { onDelete: "CASCADE" })
    @JoinTable(
        {
            name: "cancha_disciplina",
            joinColumn: { name: "idCancha", referencedColumnName: "idCancha"},
            inverseJoinColumn: { name: "idDiciplina", referencedColumnName: "idDiciplina"}
        }
    )
    disciplina: Disciplina[];*/
}
