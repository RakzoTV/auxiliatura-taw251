import { Usuario } from "src/usuario/entities/usuario.entity";
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Rol {
    @PrimaryGeneratedColumn()
    idRol: number;

    @Column()
    nombre: string;

    @ManyToMany(() => Usuario, (usuario) => usuario.roles)
    usuarios: Usuario[];

}

