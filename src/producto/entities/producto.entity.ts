import { Categoria } from "src/categoria/entities/categoria.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Producto {
    @PrimaryGeneratedColumn()
    idProd: number;

    @Column({nullable: false, length: 15})
    nombre: string;

    @Column({nullable: false, type: 'decimal', precision: 10, scale: 2})
    precio: number;

    @OneToMany(() => Categoria, (categoria) => categoria.producto, {onDelete: 'CASCADE'})
    categoria: Categoria[];

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @DeleteDateColumn()
    eliminadoEn: Date;
}
