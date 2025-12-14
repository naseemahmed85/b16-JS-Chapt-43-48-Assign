console.log('file is running');

// 1. Show an alert box on click on a link.

    document.getElementById('myLink').addEventListener('click', function(e) {
        e.preventDefault()
        alert('Link par click ho gaya!')
    });

// 2. Display some Mobile images in browser. On click on an image Show the message in alert to user.

    let mobiles = document.querySelectorAll('.mobile');

    mobiles.forEach(function(img){
        img.addEventListener('click', function () {
            alert('Thanks for purchaasing a phone from Pakistan!')
        })
    })
// 3.  Display 10 student records in table and each row should contain a delete button. If you click on a button to delete a record, entire row should be deleted. 
// Page 1 of 2Events | JAVASCRIPT
// Before delete
// After click on delete button on “Mark ” row

    function deleteRow(btn) {
        let row = btn.parentNode.parentNode;
        row.remove();
    }

// 4.  Display an image in browser. Change the picture on mouseover and set the first picture on mouseout.

    function changeImage() {
        document.getElementById("myImage").src = "./assets/mobile.5.jpg";
    }

    function resetImage() {
        document.getElementById("myImage").src = "./assets/mobile.4.webp";
    }
// 5.  Show a counter in browser. Counter should increase on click on increase button and decrease on click on decrease button. And show updated counter value in browser.

    let count = 0;

    function increase() {
        count++;
        document.getElementById("counter").innerText = count;
    }

    function decrease() {
        count--;
        document.getElementById("counter").innerText = count;
    }