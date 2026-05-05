import { Producto } from "src/producto/entities/producto.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Categoria {
    @PrimaryGeneratedColumn()
    idCat: number;

    @Column()
    idProd: number;
    
    @Column()
    nombre: string;

    //@ManyToOne(() => Producto, (producto) => producto.categoria)
    //@JoinColumn({ name: 'idProd'})
    //producto: Producto;

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @DeleteDateColumn()
    eliminadoEn: Date;
}
