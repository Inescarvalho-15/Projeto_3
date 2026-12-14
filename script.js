		let Smurfs= Number(prompt("Diz um número de Smurfs"));
		let Dado=Math.floor(Math.random() * 6) +1;
		document.write("<h2>Número de Smurfs: " + Smurfs+"</h2>");
		document.write("<h2>Número do Dado: " + Dado+"</h2>");
		document.write("<h2>Adição (Número de Smurfs + Número do Dado) :" + (Smurfs + Dado)+"</h2>");
		if(Smurfs>= Dado){
			document.write("<h2>Subtração ( Número de Smurfs - Número do Dado):" + (Smurfs - Dado)+"</h2>");
		}else{
			document.write("<h2>Subtração:Número de Smurfs insuficiente</h2>");
		}
		document.write("<h2>Multiplicação ( Número de Smurfs x Número do Dado):" + (Smurfs * Dado)+"</h2>");	
		document.write("<h2>Divisão (Número de Smurfs / Número do Dado):" + (Smurfs / Dado)+"</h2>");
		document.write("<h2>Divisão arredondada (Math.round(Número de Smurfs / Número do Dado)):" + Math.round(Smurfs / Dado)+"</h2>");
		document.write("<h2>Resto (Número de Smurfs % Número de Dado):" + (Smurfs % Dado)+"</h2>");
		let Inicial = Smurfs;
		Smurfs++; 		
		document.write("<h2>Incremento (Número de Smurfs ++):" + Smurfs+"</h2>");
	    Smurfs = inicial;
		Smurfs--;
		document.write("<h2>Decremento (Número de Smurfs --):" + Smurfs+"</h2>");
