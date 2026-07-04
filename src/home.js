export function addcontent(){
let bloc = document.getElementById("content");
 let img = document.createElement('img');
 let titre = document.createElement('h1');
 let disc = document.createElement('p');
 img.setAttribute('src','https://media.istockphoto.com/id/1829241109/photo/enjoying-a-brunch-together.jpg?s=2048x2048&w=is&k=20&c=0UD2e_KMbkkMcx4j9ZaxGf-z1nMHxch9hi3_0BQmuAo=');
 titre.innerHTML="Restaurant";
 disc.innerHTML="Welcome to our restaurant";
 bloc.appendChild(img);
 bloc.appendChild(titre);
 bloc.appendChild(disc);

}
