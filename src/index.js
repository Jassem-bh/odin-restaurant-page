console.log("hello world");
import './styles.css';
import { addcontent } from './home.js';
 import { addMenu } from './menu.js';
 import { addContact } from './contact.js';
 const homeBtn =document.querySelector('#home-btn');
const menuBtn =document.querySelector('#menu-btn');
const contactBtn=document.querySelector('#contact-btn');
const content = document.getElementById('content');
function clearContent() {
  content.innerHTML = '';
}
homeBtn.addEventListener('click', () => {clearContent();addcontent();});
menuBtn.addEventListener('click', () => {
clearContent();addMenu();});
contactBtn.addEventListener('click', () => {
  clearContent();
  addContact();});
clearContent();
addcontent();