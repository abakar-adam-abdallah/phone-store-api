// import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// @Entity()
// export class Phone {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column()
//   brand: string;

//   @Column()
//   model: string;

//   @Column('decimal', { precision: 10, scale: 2 })
//   price: number;

//   @Column({ default: true })
//   inStock: boolean;
// }


import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Phone {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ default: true })
  inStock: boolean;
}
