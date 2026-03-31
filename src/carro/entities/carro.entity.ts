import { Column, DeleteDateColumn, Entity, ManyToMany, OneToMany, OneToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Carro {

    @PrimaryGeneratedColumn()
    idCarro: number;

    @Column({nullable: false, length: 10})
    marca: string;

    @Column({nullable: false, length: 10})
    modelo: string;

    @Column({nullable: false, type: 'decimal', precision: 10, scale: 2})
    precio: number;

    @DeleteDateColumn()
    eliminadoEn: Date;
}
