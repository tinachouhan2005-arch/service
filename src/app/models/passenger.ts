export interface Ipassenger{
    id:number
    fullname:string
    checkedIn:boolean
    checkInDate:number|null
    children: Ichildern[]|null
}

export interface Ichildern{
    name:string
    age:number
}