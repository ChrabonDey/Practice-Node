
const inputArguments=process.argv.slice(2);

const text=inputArguments.join(" ")

if(!text){
    console.log("Please provide a message to large")
    process.exit(1)
}
console.log(text)