import { Persona } from "src/persona/entities/persona.entity";
import { Reserva } from "src/reserva/entities/reserva.entity";
import { Rol } from "src/rol/entities/rol.entity";
import { Column, Entity, JoinColumn, JoinTable, ManyToMany, OneToMany, OneToOne, PrimaryColumn } from "typeorm";

@Entity()
export class Usuario {

    @PrimaryColumn()
    idUsuario: number;

    @OneToOne(() => Persona, (persona) => persona.usuario)
    @JoinColumn({name: "idUsuario"})
    persona: Persona;

    @Column()
    user: string;

    @Column()
    pass: string;

    @OneToMany(() => Reserva, (reserva) => reserva.usuario)
    reserva: Reserva[];
    

    @ManyToMany(() => Rol, (rol) => rol.usuarios)
    @JoinTable({
        name: "usuario_rol",
        joinColumn: {
            name: "idUsuario",
            referencedColumnName: "idUsuario"},
        inverseJoinColumn: {
            name: "idRol",
            referencedColumnName: "idRol"
        }
    })
    roles: Rol[];

}
