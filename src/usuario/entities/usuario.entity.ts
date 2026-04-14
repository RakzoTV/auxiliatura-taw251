
import { Persona } from "src/persona/entities/persona.entity";
import { Reserva } from "src/reserva/entities/reserva.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryColumn } from "typeorm";

@Entity()
export class Usuario {
    
    @PrimaryColumn()
    idUsuario: number;

    @Column()
    user: string;

    @OneToOne(() => Persona, (persona) => persona.usuario)
    @JoinColumn({name: "idUsuario"})
    persona: Persona;

    @OneToMany(() => Reserva, (reserva) => reserva.usuario, { onDelete: "CASCADE"})
    reserva: Reserva[];
}
