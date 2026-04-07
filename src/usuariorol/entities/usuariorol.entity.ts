import { Usuario } from "src/usuario/entities/usuario.entity";
import { Entity, ManyToOne } from "typeorm";

@Entity()
export class Usuariorol {
/*
    @ManyToOne(() => Usuario, (usuario) => usuario.usuariorol)
    usuario: Usuario;

    @ManyToOne(() => Rol, (rol) => rol.usuariorol)
    rol: Rol;*/
}
