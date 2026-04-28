import { Usuario } from "src/usuario/entities/usuario.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Reserva {
    @PrimaryGeneratedColumn()
    idReserva: number;

    @Column()
    idUsuario: number;

    @Column()
    fecha: Date;

    /*
    @ManyToOne(() => Usuario, (usuario) => usuario.reserva)
    @JoinColumn({ name: "idUsuario" })
    usuario: Usuario;*/

}
