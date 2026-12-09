 function getData(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
resolve("Student Details Received");
        },2000);
    })
    
}
async function display(){
    console.log("Fetching Data.....");
    let result = await getData();
    console.log(result);
    console.log("Program Completed ")
}
    //awaits waits for sometime and gives a statements and give the data after sometime its used to fetch data from the database 
    //then() resolves the successful completeion
    //catch() handles rejected promises
    //reject indicates failure
    //resolve indicates success 

    //Online Shopping - Order Confirmation
    function placeOrder(ProductAvailable){
        return new Promise((resolve,reject)=>{
            console.log("Checking Product Availability....");
            setTimeout(()=>{
                if(ProductAvailable ){
                    resolve("Order Placed SuccessFully");
                }else{
                    reject("Sorry!! Product Is Out Of Stock");
                }
            },2000);
        });
    }
    placeOrder(true)
    .then((message) => {console.log(message);
    })
    .catch((error) => {console.log(error);

    });
    //Method/property                
     /*toUpperCase()               
    ,toLowerCase()
    ,charAt()
    ,indexOf()
    ,Include()
    ,slice()
    ,replace()
    ,trim()
    ,concat()*/
    // Date Methods
    //getDate     Return Of The DAy Of The Month(1-31);
    //getDay      Return of the Day of The week(0-6)
    //getMonth    Return The Month (0-11)
    //getFullYear return the Four-digit year
    //getHours    
    //getMinutes
    //getSeconds
    //getTime
    //setFullYear
    //toDataString
    //toLocalDataString
