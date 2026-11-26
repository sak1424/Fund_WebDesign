// challenge 1
// function challenge1(width, height) {
//     let rectangleString = '';
//     // Your code
//     for(let i=0; i<height; i++ ){
//         for(let j=0; j<width; j++){
//             rectangleString+='*';
//         }
//         rectangleString+="\n"
//     }
//     return rectangleString;
// }

// console.log(challenge1(5,2))

// challenge 2
// let array=[1,2,3,4,5]
// function challenge2(array){
//     let temp='[';
//     for(let i= array.length-1; i>0;i--){
//         temp+=array[i]+",";
//     }
//     temp+=array[0]+"]"
//     return temp;

// }

// console.log(challenge2(array));

// challenge 3
// let arr=[85,90,78,92]
// function challenge3(arr){
//     let sum=0;
//     for(let i=0;i<arr.length;i++){
//         sum+=arr[i]
//     }
//     sum=sum/arr.length
//     return sum;
// }
// console.log(challenge3(arr));

// challenge 4
// function countChar(text, char) {
//   let count = 0;
//   for (const ch of text) {
//     if (ch === char) {
//       count++;
//     }
//   }
//   return count;
// }

//challenge 5
// function countWords(text) {
//   const trimmed = text.trim();
//   if (trimmed === "") return 0;
//   return trimmed.split(/\s+/).length;
// }

// console.log(countWords("hello world"));            
// console.log(countWords("this is the best day"));   
// console.log(countWords("a bb ccc ddddddd e"));   
// console.log(countWords("   "));   

//challenge 6
// function declareWinner(votes) {
//   if (!votes || votes.length === 0) {
//     return "There is not vote yet";
//   }

//   const counts = { A: 0, B: 0, C: 0 };

//   for (const vote of votes) {
//     if (Object.hasOwn(counts, vote)) {
//       counts[vote]++;
//     }
//   }

//   const maxVotes = Math.max(counts.A, counts.B, counts.C);
//   const winners = Object.keys(counts).filter((candidate) => counts[candidate] === maxVotes);

//   if (winners.length === 1) {
//     return `${winners[0]} is the winner`;
//   }

//   if (winners.length === 2) {
//     return `${winners[0]} and ${winners[1]} are both winners`;
//   }

//   return `${winners[0]}, ${winners[1]}, and ${winners[2]} are all winners`;
// }

// // Test cases
// console.log(declareWinner(["A", "B", "A", "C", "A"])); 
// console.log(declareWinner(["A", "B", "B", "C", "A"])); 
// console.log(declareWinner([]));                       
