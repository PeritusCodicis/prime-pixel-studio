// MOBILE MENU 
Function toggleMenu() { 
Const navLinks = document.getElementById(“navLinks”); 
navLinks.classList.toggle(“active”); 
} 
// AUTOMATIC COPYRIGHT YEAR 
Document.getElementById(“year”).textContent = 
New Date().getFullYear(); 
// CLOSE MOBILE MENU WHEN A LINK IS CLICKED 
Const links = document.querySelectorAll(“#navLinks a”); 
Links.forEach(function(link) { 
Link.addEventListener(“click”, function() { 
Document.getElementById(“navLinks”) 
.classList.remove(“active"); 
}); 
}); 