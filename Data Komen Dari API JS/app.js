
async function fetchComments() {
    try {

        // Memanggil API
        const response = await fetch('https://jsonplaceholder.typicode.com/comments');
        const data = await response.json();

        // Memaparkan 5 komen sahaja
        displayComments(data.slice(0, 5));

    } catch (error) {

        // Memaparkan mesej ralat
        document.getElementById('comments-container').innerHTML =
        `<p style="color: red;">Maaf, gagal memuatkan komen pengguna buat masa ini. Sila cuba lagi kemudian.</p>`;
    }
}

fetchComments();

function displayComments(comments) {

    const container = document.getElementById('comments-container');
    container.innerHTML = '';

    comments.forEach(comment => {

        const data = document.createElement('div');

        data.innerHTML =
        `<p><strong>ID:</strong> ${comment.id}</p>
        <p><strong>Nama:</strong> ${comment.name}</p>
        <p><strong>Emel:</strong> ${comment.email}</p>
        <p><strong>Komen:</strong> ${comment.body}</p>
        <hr>`;

        container.appendChild(data);
    });
}
