
// Basic Mathematical Operations

function calculation(num1,num2,Operations)
{

    switch (Operations) {

        case "+":
            let sum=num1+num2;
            console.log(sum);
            break;
    
        case "-":
            let minus=num1-num2;
            console.log(minus);
            break;
    
        case "*":
            let multi=num1*num2;
            console.log(multi);
            break;
    
        case "/":
            let divide=num1/num2;
            console.log(divide);
            break;
    
        default:
            console.log("enter the an correct Operation");
            
    }
}
calculation(2,6,"+");

// To Square Root or Not
function squareRoot(arr)
{
    let newArr=arr.map((el)=>{
        let root=Math.sqrt(el);
        if(Number.isInteger(root))
        {
            return root;
        }
        return el**2;
    });
    console.log(newArr);
    
}
squareRoot([4,6,8,9]);

// Count by X
function countBy(num,n)
{
    let arr=[];
    for(let i=0;i<=num*n;i++)
    {
        if(i==0)
        {
            continue
        }
        if(i%num==0)
        {
            arr.push(i);
        }
    }
    console.log(arr);
    
}
countBy(3,10)

//  Remove String Spaces
function removeSpaces(str)
{
    let newStr= str.replaceAll(' ','');
    console.log(newStr);
}
removeSpaces("as  maa abdel wh ab");