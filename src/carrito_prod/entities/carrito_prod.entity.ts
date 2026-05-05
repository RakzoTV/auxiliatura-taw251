import { Carrito } from "src/carrito/entities/carrito.entity";
import { Producto } from "src/producto/entities/producto.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class CarritoProd {
    @PrimaryGeneratedColumn()
    idCarritoProd: number;

    @Column()
    idCarrito: number;

    @Column()
    idProd: number;

    //relaciones
    @ManyToOne(() => Carrito, (carrito) => carrito.carritoProds)
    @JoinColumn({ name: "idCarrito" })
    carrito: Carrito;

    @ManyToOne(() => Producto, (producto) => producto.carritoProds)
    @JoinColumn({ name: "idProd" })
    producto: Producto;

    @Column()
    cantidad: number;

    @Column({ type: "decimal", precision: 10, scale: 2 })
    precioUnitario: number;

    @CreateDateColumn()
    añadidoEn: Date;
}
