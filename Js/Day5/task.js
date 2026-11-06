// const number=[10, 20, 30, 40];
// const result= number.some((num) => num>35);
// console.log(result);


// // task2

// const mark=[50, 60, 70, 80];
// const result2=mark.every((num) => num>75);
// console.log(result2);

// // task3 

// const emp=['admin','start',"end"];
// const sum=emp.includes("admin")
// console.log(sum);

// // task4

// const salary=[2000,3000,4000,9000,6000];
// const total=salary.reduce((acc,cur) =>{
//     return acc+cur
// },0)
// console.log(total);

// // task 5

// const product=[{price:3000,quantity:2},
//     {price:3540,quantity:2},
//     {price:3400,quantity:3},]
    
//     const tot=product.reduce((acc,crr)=>{
//     //   const{price,quantity}=product  
//         return acc+crr.price*crr.quantity

//     },0)

//     console.log(tot);



//     // task 6

//     const val=[20000,40000,43000,90000]

//     const daat=val.filter((num)=>num>30000)
//     console.log(daat)




    // task7


    //   const student=[{id:1,name:"goku"},
    //     {id:2,name:"gow"},
    //     {id:3,name:"gow"}

    // ]
    // const stuData=student.find((num)=>num.id===2)
    // console.log(stuData)


    // task8
    //   const student=[{id:1,name:"goku"},
    //     {id:2,name:"gow"},
    //     {id:3,name:"gow"}

    // ]
    // const stuData=student.findIndex((num)=>num.id===2)
    // console.log(stuData)


    // task9


    const sum=(...value)=>{
        let largest=0
        for(let a=0;a<value.length;a++){
            if(largest>a){
                largest=a
            }
        }
console.log(largest);

    }
    sum(12,44,54,65,76)