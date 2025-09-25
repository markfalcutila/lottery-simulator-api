import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, BaseEntity } from "typeorm";

@Entity()
export class DrawResults extends BaseEntity {
  @PrimaryGeneratedColumn()
  drawId!: string;

  @Column("simple-json") 
  machines!: { id: number; number: number; color: string }[];

  @Column()
  gameId!: number;

  @CreateDateColumn()
  createdAt!: Date;
}
