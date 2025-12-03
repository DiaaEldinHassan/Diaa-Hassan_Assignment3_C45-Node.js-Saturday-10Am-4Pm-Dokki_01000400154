function majorityElement(nums) {
    let hashTable={};
    let max=0;
    let number=0;
    for (const n of nums) {
        hashTable[n]=(1+hashTable[n])||(1+0);
        if(hashTable[n]>max)
        {
            max=hashTable[n];
            number=n;
        }
    }
    console.log({hashTable:hashTable,MaxNumber:max,number:number});
}

majorityElement([2,2,1,1,1,2,2])