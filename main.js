const fs=require("node:fs");
const path=require("node:path");
const {createGzip}=require("zlib");
const filePath=path.resolve("big.txt");
const destPath=path.resolve("DestFile.txt.gz");
// ==============================Q1==================================


const readStream= fs.createReadStream(filePath,{encoding:"utf-8"});
readStream.on("data",(chunk)=>{
    console.log("===Question 1===");
    console.log(chunk);
    console.log("===========================")
});

// ==============================Q2==================================

const readStreamQ2=fs.createReadStream(filePath,{encoding:"utf-8"});
const writStreamQ2=fs.createWriteStream(destPath,{encoding:"utf-8"});
readStreamQ2.on("data",(chunk)=>{
    console.log("===Question 2===");
    writStreamQ2.write(chunk+` From file ${filePath}`);
    console.log(chunk);
    console.log("===========================")
});

// ==============================Q3==================================
const zip=createGzip();
const pipeStream=fs.createReadStream(filePath,{encoding:"utf-8"});
pipeStream.pipe(zip).pipe(writStreamQ2);

// ========================================================================================
// ==============================Part Two=============================
