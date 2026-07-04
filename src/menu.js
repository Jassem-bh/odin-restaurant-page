export function addMenu(){
    let bloc=document.getElementById('content');
    let titre=document.createElement("h1");
    titre.innerHTML="our Menu"; 
    let sec1= document.createElement("p");
    sec1.innerHTML="Pizza Margherita -$10"; 
    let sec2 = document.createElement("p");
    sec2.innerHTML="Grilled Salmon - $18";
    let sec3 = document.createElement("p");
    sec3.innerHTML="Grilled Salmon -18$";
    bloc.appendChild(titre);
    bloc.appendChild(sec1);
    bloc.appendChild(sec2);
    bloc.appendChild(sec3);
}