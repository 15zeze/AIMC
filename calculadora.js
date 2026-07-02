function calculadorIMC(){

    //entrada
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    //processamento

if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                document.getElementById('resultadoIMC').textContent = "IMC: --";
                document.getElementById('classificacao').textContent = "Classificação: --";
                return;
            }

            const imc = peso / (altura * altura);

            let classificacao = "";
            if (imc < 18.5) classificacao = "Abaixo do peso";
            else if (imc < 24.9) classificacao = "Peso normal";
            else if (imc < 29.9) classificacao = "Sobrepeso";
            else if (imc < 34.9) classificacao = "Obesidade grau I";
            else if (imc < 39.9) classificacao = "Obesidade grau II";
            else classificacao = "Obesidade grau III";

            document.getElementById('resultadoIMC').textContent = `IMC: ${imc.toFixed(2)}`;
            document.getElementById('classificacao').textContent = `Classificação: ${classificacao}`;
        }

       
       

    //Saida
        document.getElementById('peso').addEventListener('input', calcularIMC);
        document.getElementById('altura').addEventListener('input', calcularIMC);

