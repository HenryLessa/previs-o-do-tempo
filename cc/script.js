let chave = "97161f19afece514b5d88ad745c44507";

const clique= () => {
    let cidade = document.querySelector(".input-cidade").value;
    
    if (!cidade) {
        alert("digite o nome da cidade");
    }
    else {
        buscarCidade(cidade)
    }

}

//https://api.openweathermap.org/data/2.5/weather?q=   {city name}&appid={API key};

async function buscarCidade(Cidade){
        let dados =  await fetch(
            "https://api.openweathermap.org/data/2.5/weather?q="+
            Cidade +
            "&appid=" +
            chave +
            "&lang=pt_br" +
            "&units=metric")

        .then(res => res.json())

            colocaNaTela(dados)

        console.log(dados);

        
}

function colocaNaTela(dados) {
    document.querySelector(".nome-cid").innerHTML = dados .name;
    document.querySelector(".tpr").innerHTML = dados .main.temp;
    document.querySelector(".desc").innerHTML = dados.weather[0].description;
    document.querySelector(".umi").innerHTML = dados.main.humidity + "%";
    document.querySelector(".img").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png"
}