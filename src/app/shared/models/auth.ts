export interface Ilogin{
    email:string,
    password:string
}


export interface Iregister{
    email:string,
    password:string,
    // userRole: 'admin' | 'buyer' |'SuperAdmin'
    fname:string
    lname:string
    mobno:string 

}