import { Usuario } from "src/usuario/entities/usuario.entity";
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Persona {
    @PrimaryGeneratedColumn()
    idPersona: number;

    @Column()
    nombre: string;

    /*
    @OneToOne(() => Usuario, (usuario) => usuario.persona, {onDelete: "CASCADE"})
    usuario: Usuario;*/

}
