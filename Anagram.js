let a = "listen";
let b = "silent";

if (a.split("").sort().join("") === b.split("").sort().join("")) {
	console.log("Anagram");
} else {
	console.log("Not Anagram");
}
