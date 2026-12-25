let input=document.querySelector("#ip");
let output=document.querySelector("#output");

document.querySelector("#btn").addEventListener("click",(event)=>{
	let num=Number(input.value);
	new Promise((resolve)=>{
		setTimeout(()=>{
			output.textContent = "Result: " + num;
			resolve(num);
		},2000);
	})
	.then((data)=>{
		return new Promise((resolve)=>{
			setTimeout(()=>{
				output.textContent="Result: "+ data*2;
				resolve(data*2);
			},2000);
		})
	})
	.then((data)=>{
		return new Promise((resolve)=>{
			setTimeout(()=>{
				output.textContent="Result: "+ (data-3);
				resolve(data-3);
			},1000);
		})
	})
	.then((data)=>{
		return new Promise((resolve)=>{
			setTimeout(()=>{
				output.textContent="Result: "+ (data/2);
				resolve(data/2);
			},1000);
		})
	})
	.then((data)=>{
		return new Promise((resolve)=>{
			setTimeout(()=>{
				output.textContent="Final Result: "+ (data+10);
				resolve(data + 10);
			},1000);
		})
	})
})
