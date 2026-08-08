import { model, Schema } from "mongoose";

const EmployeeeSchema=new Schema({

 name:{
    type:String,
    required:true,
    trim:true
 }
 ,
 email:{
    type:String,
    required:true,
    trim:true
 },
 phone:{
    type:String,
    required:true,

 },
 department:{
    type:String,
    required:true
 },
 designation:{
    type:String,
    required:true
 },
 salary:{
    type:Number,
    required:true
 }


},{timestamps:true})


const EmployeeModel = model("Employee",EmployeeeSchema)

export default EmployeeModel