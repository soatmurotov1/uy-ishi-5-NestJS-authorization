import { AllowNull, BelongsToMany, Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Col } from "sequelize/lib/utils";

@Table({tableName:"auth"})

export class User extends Model{
    @Column({
        type:DataType.INTEGER,
        autoIncrement:true,
        primaryKey:true
    })
    declare id : number

    @Column({
        type:DataType.STRING,
        allowNull: false
    })
    name: string

    @Column({
        type:DataType.STRING,
        allowNull:false
    })
    email: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    password: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    role: string
    
}