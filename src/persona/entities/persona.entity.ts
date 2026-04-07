import { Usuario } from "src/usuario/entities/usuario.entity";
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Persona {
    @PrimaryGeneratedColumn()
    idPersona: number;

    @OneToOne(() => Usuario, (usuario) => usuario.persona)
    usuario: Usuario;

    @Column()
    nombre: string;

    @Column()
    apellido: string;
}
