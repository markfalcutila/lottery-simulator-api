import { BaseEntity, Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Games extends BaseEntity{
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    code!: string;

    @Column()
    name!: string;

    @Column()
    description!: string;

    @Column()
    isActive!: boolean;
}