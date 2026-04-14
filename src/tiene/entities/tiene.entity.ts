import { Cancha } from "src/cancha/entities/cancha.entity";
import { Disciplina } from "src/disciplina/entities/disciplina.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Tiene {
    @PrimaryGeneratedColumn()
    idTiene: number;

    @Column()
    idCancha: number;

    @Column()
    idDiciplina: number;

    @Column()
    atributoXD: string;

    @ManyToOne(() => Cancha, (cancha) => cancha.disciplinas)
    @JoinColumn({name: "idCancha"})
    cancha: Cancha;

    @ManyToOne(() => Disciplina, (disciplina) => disciplina.canchas)
    @JoinColumn({name: "idDiciplina"})
    disciplina: Disciplina;

    @Column()
    creadoEn: Date;

}
