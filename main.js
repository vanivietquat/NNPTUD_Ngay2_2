async function getData() {
    try {
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();
        let body = document.getElementById('table_body');
        body.innerHTML = '';
        for (const post of posts) {
            let style = post.isDeleted ? 'style="text-decoration: line-through; color: #999;"' : '';
            body.innerHTML += `<tr ${style}>
                <td>${post.id}</td>
                <td>${post.title}</td>
                <td>${post.views}</td>
                <td><input type='submit' value='Delete' onclick='
                Delete(${post.id})'></td>
            </tr>`
        }
    } catch (error) {
        console.log(error);
    }
}
async function Save() {
    let id = document.getElementById('txt_id').value;
    let title = document.getElementById('txt_title').value;
    let views = document.getElementById('txt_views').value;
    
    if (!id) {
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();
        let maxId = Math.max(...posts.map(p => parseInt(p.id)), 0);
        id = String(maxId + 1);
    }
    
    let getItem = await fetch('http://localhost:3000/posts/' + id);
    if (getItem.ok) {
        let res = await fetch('http://localhost:3000/posts/'+id, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                views: views
            })
        })
        if (res.ok) {
            console.log("thanh cong");
            document.getElementById('txt_id').value = '';
            document.getElementById('txt_title').value = '';
            document.getElementById('txt_views').value = '';
            getData();
        }
    } else {
        //create
        let res = await fetch('http://localhost:3000/posts', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: id,
                title: title,
                views: views,
                isDeleted: false
            })
        })
        if (res.ok) {
            console.log("thanh cong");
            document.getElementById('txt_id').value = '';
            document.getElementById('txt_title').value = '';
            document.getElementById('txt_views').value = '';
            getData();
        }
    }
}
async function Delete(id) {
    let res = await fetch('http://localhost:3000/posts/' + id, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            isDeleted: true
        })
    })
    if (res.ok) {
        console.log("xoa thanh cong");
        getData();
    }
}
getData();

