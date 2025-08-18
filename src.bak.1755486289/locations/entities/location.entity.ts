import { Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';
@Entity('locations') @Unique(['name'])
export class Location { @PrimaryGeneratedColumn() id:number; @Column() name:string; }
