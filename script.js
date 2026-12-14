        let Smurfs= Number(prompt("Diz um número de Smurfs")); // Solicita ao utilizador o número de Smurfs
		let Dado=Math.floor(Math.random() * 6) +1; // Gera um número inteiro aleatório entre 1 e 6
		document.write("<h2>Número de Smurfs: " + Smurfs+"</h2>"); // Apresenta os valores iniciais
		document.write("<h2>Número do Dado: " + Dado+"</h2>"); 
		document.write("<h2>Adição (Número de Smurfs + Número do Dado) :" + (Smurfs + Dado)+"</h2>"); // Calcula a soma dos dois valores
		if(Smurfs>= Dado){
			document.write("<h2>Subtração ( Número de Smurfs - Número do Dado):" + (Smurfs - Dado)+"</h2>"); 
		}else{ 
			document.write("<h2>Subtração:Número de Smurfs insuficiente</h2>");
		}
		document.write("<h2>Multiplicação ( Número de Smurfs x Número do Dado):" + (Smurfs * Dado)+"</h2>"); // Calcula o produto dos dois valores	
		document.write("<h2>Divisão (Número de Smurfs / Número do Dado):" + (Smurfs / Dado)+"</h2>"); // Calcula o quociente dos dois valores
		document.write("<h2>Divisão arredondada (Math.round(Número de Smurfs / Número do Dado)):" + Math.round(Smurfs / Dado)+"</h2>"); // Arredonda o resultado da divisão ao inteiro mais próximo
		document.write("<h2>Resto (Número de Smurfs % Número de Dado):" + (Smurfs % Dado)+"</h2>");
		let Inicial = Smurfs; // Guarda o número inicial de Smurfs
		Smurfs++; 		
		document.write("<h2>Incremento (Número de Smurfs ++):" + Smurfs+"</h2>"); // Aumenta o valor em uma unidade
	    Smurfs = Inicial; // Repõe o valor inicial
		Smurfs--;
		document.write("<h2>Decremento (Número de Smurfs --):" + Smurfs+"</h2>"); // Diminui o valor em uma unidade
