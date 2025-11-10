// 1. Alternar ícono de menú y barra de navegación (Funcionalidad Responsive)
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    // Cambia el ícono de hamburguesa (fa-bars) a una 'X' (fa-xmark) y viceversa
    menuIcon.classList.toggle('fa-xmark'); 
    navbar.classList.toggle('active');     // Muestra/oculta la barra de navegación
};

// 2. Resaltar enlaces activos al hacer scroll
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        // Calcula la posición de scroll relativa a la sección
        let top = window.scrollY;
        let offset = sec.offsetTop - 150; // 150px de margen superior
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            // Elimina la clase 'active' de todos los enlaces
            navLinks.forEach(links => {
                links.classList.remove('active');
            });
            // Agrega la clase 'active' al enlace correspondiente a la sección visible
            document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
        };
    });

    // 3. Ocultar el menú al hacer clic en un enlace (en móvil)
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};