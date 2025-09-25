import { Entity, PrimaryGeneratedColumn, Column, BaseEntity } from "typeorm";

@Entity()
export class Bets extends BaseEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number;

  @Column("simple-json") // saves [1,2,3,4] as "1,2,3,4"
  betOn!: number[];

  @Column("decimal", { precision: 10, scale: 2 })
  amount!: number;

  @Column()
  gameId!: number;

  @Column({ default: "pending" })
  status!: string;
}
