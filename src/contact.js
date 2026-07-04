export function addContact (){
    let bloc = document.getElementById("content"); 
    let  titre = document.createElement("h1"); 
    titre.innerHTML="Contact Us "; 
   let  poste1 = document.createElement("h4");
    poste1.innerHTML="Manager"
    let numManager = document.createElement("p");
     numManager.innerHTML="+21655 555 555";
     let mail1 = document.createElement('p');
     mail1.innerHTML="manager_one@gmail.com";
      let  poste2 = document.createElement("h4");
     poste2.innerHTML="chef"
    let numChef = document.createElement("p");
     numChef.innerHTML="+21666 666 555";
     let mail2 = document.createElement('p');
     mail2.innerHTML="chef_one@gmail.com";
      bloc.appendChild(titre);
    bloc.appendChild(poste1);
    bloc.appendChild(numManager);
    bloc.appendChild(mail1);
     bloc.appendChild(poste2);
    bloc.appendChild(numChef);
    bloc.appendChild(mail2);
}