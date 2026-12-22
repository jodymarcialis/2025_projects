// Section pour le bouton qui fait retourner en haut de la page
        const btn = document.querySelector('.btn'); // cherche la classe btn


        // To top: bouton qui fait remonter en haut de la page 
        function totop() { 
            window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
            })
        };

        function menuRoll() {
            var x = document.getElementById("myLinks");
            if (x.style.display === "block") {
                x.style.display = "none";
            } else {
                x.style.display = "block";
            }
        }

        // Methods for the hamburger menu
        function openNav() {
            document.getElementById("mySidebar").style.width = "250px";
            document.getElementById("main").style.marginLeft = "250px";
        }

        function closeNav() {
            document.getElementById("mySidebar").style.width = "0";
            document.getElementById("main").style.marginLeft= "0";
        }