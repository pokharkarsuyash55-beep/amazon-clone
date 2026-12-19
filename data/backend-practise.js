const xhr = new XMLHttpRequest();

xhr.addEventListener('load', () => {
    if (xhr.status >= 200 && xhr.status < 300) {
        console.log(xhr.response);
    } else {
        console.error('Request failed:', xhr.status);
    }
});

xhr.addEventListener('error', () => {
    console.error('Network error');
});

xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();