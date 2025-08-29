window.onload = function () {
    var macAddress = userMac;

    var cleanMac = macAddress.replace(/:/g, '');
    var secondChar = cleanMac.charAt(1).toLowerCase();
    
    var randomMacChars = ['2', '6', 'a', 'e'];
    
    var form = document.getElementById('login-in');
    if (form) {
        var warningDiv = document.createElement('div');
        warningDiv.style.color = "red";
        warningDiv.style.marginTop = "10px";
        warningDiv.style.marginBottom = "10px";
        
        var message = "MAC: " + macAddress;

        if (randomMacChars.indexOf(secondChar) > -1) {
            message += "<br>Anda menggunakan MAC acak. Mohon matikan fitur ini di perangkat Anda untuk bisa menggunakan voucher.";
            // Tambahkan tautan ke halaman tutorial
            message += "<br><a href='tutorial-mac.html' style='color:#3498db; text-decoration:underline;'>Klik di sini untuk melihat tutorial</a>";
        }
        
        warningDiv.innerHTML = message;
        form.appendChild(warningDiv);
    }
};