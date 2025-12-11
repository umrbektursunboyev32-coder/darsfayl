//11.12.2025 Mavzu objects
// let mevalar=['Olma','Gilos','Shaftoli','Uzum']
// console.log(mevalar)
// console.log(mevalar[2])
let person={
    ism: 'Umrbek',
    fam: 'Tursunboyev',
    age: 14,
    manzil: 'Hamid Olimjon MFY',
    info: function(){
        return `mijoz ismi ${this.ism} u ${this.age} yoshda va ${this.manzil} da istiqomat qiladi`
    },
    otaona:{
        otaism: 'Umidjon',
        onaism:'Zamira',
        otaage: 46,
        onaage:39
    }
}
console.log(person)
console.log(person.manzil)
person.mahtab=4
person.age=13
console.log(person.info())
console.log(person.otaona.onaism)
console.log(Object.entries(person))
console.log(Object.keys(person))
console.log(Object.values(person))
let a={ism: "Umrbek"}
let b={age: "13"}
let c=Object.assign(a,b)
console.log(c)

