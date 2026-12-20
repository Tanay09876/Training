    async function fetchUser() {
            try {
                const data = await fetch('https://jsonplaceholder.typicode.com/todos/1');
                const res = await data.json();
                console.log(res);
            } catch (err) {
                console.log(err);
            }
        }

        fetchUser();