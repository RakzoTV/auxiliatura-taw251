import { CarritoProd } from "src/carrito_prod/entities/carrito_prod.entity";
import { Usuario } from "src/usuario/entities/usuario.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Carrito {
    @PrimaryGeneratedColumn()
    idCarrito: number;

    @Column()
    idUsuario: number;

    @ManyToOne(() => Usuario, (usuario) => usuario.carritos)
    @JoinColumn({ name: "idUsuario" })
    usuario: Usuario;

    // Los estados Activo, Abandonado, Convertido
    @Column()
    estado: string;

    @Column({nullable: true})
    expiraEn: Date;

    @OneToMany(() => CarritoProd, (carritoProd) => carritoProd.carrito)
    carritoProds: CarritoProd[];

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    /*
    @DeleteDateColumn()
    eliminadoEn: Date;
    */
}
