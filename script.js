
function searchCafe() {

    var location = document.getElementById("location").value;

    if (location == "") {

        document.getElementById("message").innerHTML =
            "Please enter your location!";

    } else {

        var search = "cafes in " + location;

        var url = "https://www.google.com/maps/search/?api=1&query="
                  + encodeURIComponent(search);

        window.open(url, "_blank");

        document.getElementById("message").innerHTML =
            "Opening cafes near " + location;
    }
}


function findNearby() {

    if (navigator.geolocation) {

        document.getElementById("message").innerHTML =
            "Finding your location...";

        navigator.geolocation.getCurrentPosition(

            function(position) {

                var latitude = position.coords.latitude;
                var longitude = position.coords.longitude;

                var search = "cafes near " + latitude + "," + longitude;

                var url = "https://www.google.com/maps/search/?api=1&query="
                          + encodeURIComponent(search);

                window.open(url, "_blank");

                document.getElementById("message").innerHTML =
                    "Showing cafes near your location!";

            },

            function() {

                document.getElementById("message").innerHTML =
                    "Unable to find location. Please allow location access.";

            }
        );

    } else {

        document.getElementById("message").innerHTML =
            "Location is not supported by your browser.";

    }
}