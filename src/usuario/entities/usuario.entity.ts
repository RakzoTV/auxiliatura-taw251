
import { Carrito } from "src/carrito/entities/carrito.entity";
import { Persona } from "src/persona/entities/persona.entity";
import { Reserva } from "src/reserva/entities/reserva.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Usuario {
    
    @PrimaryGeneratedColumn()
    idUsuario: number;

    @Column()
    user: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @OneToMany(() => Carrito, (carrito) => carrito.usuario)
    carritos: Carrito[];

    /*
    @OneToOne(() => Persona, (persona) => persona.usuario)
    @JoinColumn({name: "idUsuario"})
    persona: Persona;

    @OneToMany(() => Reserva, (reserva) => reserva.usuario, { onDelete: "CASCADE"})
    reserva: Reserva[];
    */
}
