import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, BaseEntity, ManyToMany, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./user-entity";

@Entity()
export class Wallet extends BaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

    // Relation to User
  @ManyToOne(() => User, (user) => user.wallets, { eager: true })
  @JoinColumn({ name: "userId" })
  user!: User;

  @Column("decimal", { precision: 12, scale: 2, default: 0 })
  balance!: number;

  @Column({ default: 1 })
  status!: number; // 1 = active, 2 = suspended, 3 = closed

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
