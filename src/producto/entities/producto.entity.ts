import { Column, DeleteDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Producto {
    @PrimaryGeneratedColumn()
    idProd: number;

    @Column({nullable: false, length: 10})
    nombre: string;

    @Column({nullable: false, type: 'decimal', precision: 10, scale: 2})
    precio: number;

    @DeleteDateColumn()
    eliminadoEn: Date;
}
