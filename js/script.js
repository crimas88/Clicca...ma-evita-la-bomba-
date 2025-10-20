document.addEventListener("DOMContentLoaded", function(){
  
const ul = document.getElementById("lista");
const bomb = "immagini/bomb.png";
const rainbow = "immagini/rainbow.png";
let cont = 0;
let p = document.querySelector(" p span");
let messaggio = document.getElementById("fine");
const btn = document.getElementById("new");

for(let i=0; i<16; i++)
  {
    const li=document.createElement("li");
    ul.appendChild(li);
  }

  // Scelgo una posizione casuale per la bomba
  let posizioneBomba = Math.floor(Math.random()*16);

  // Variabile per sapere se il gioco è finito
  let fineGioco = false;

  // Prendo tutti i <li>
  let tuttiLi = document.getElementsByTagName("li");

  // Assegno un evento a ciascun <li>
  for(let i=0;i<tuttiLi.length; i++)
    {
      // salvo la posizione corrente
      tuttiLi[i].posizione = i;
      tuttiLi[i].onclick=function()
      {
        if(fineGioco == false)
          {
            // creo immagine
            let img = document.createElement("img");
            // controllo se la posizione è quella della bomba
            if(this.posizione == posizioneBomba)
              {
                img.src=bomb;
                this.appendChild(img);
                fineGioco = true;
                messaggio.style.display="block";
                p.innerHTML = "Dopo <span> " + cont + "</span> click";
              }else{
                img.src = rainbow;
                this.appendChild(img);
                cont ++;
              }
               btn.onclick = function()
                  {
                    location.reload();
                  }
          }
      }   
    }

   
});//DOMContentLoaded


