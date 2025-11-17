// TODO: Create a Promise that simulates fetching user data 
// - The Promise should resolve after 1.5 seconds 
// - If userId is positive, resolve with user data object 
// - If userId is negative or zero, reject with an error 
// - User data should include: id, name, email, and registrationDate

const fetchUserData = true
function fetchUserData(userId) {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            if (userId > 0) {
                const userData = {
                    id: "xiaoba",
                    name: "Lutfeeya",
                    email: "cupidlikeperson@gmail.com",
                    registrationDate: 28 February 2025
                };
                resolve(userData);
            } else{
                reject(new Error("User ID must be positive."));
            }
        }, 1000);
    });
}
fetchUserData(28)
    .then(user => {
        console.log("User data fetched sucessfully:",user);
    })
    .catch(error => {
        console.error("Error fetching user data:", error.message);
    })

// TODO: Create a function that uses template literals for HTML generation 

function generationUserHTML(userData) {
    return `
        <div> 
            <h2>$(userData.name)</h2>
            <p>Email: $(userData.email)</p>
            <p>Registration Date: $(userData.registrationDate)</p>
        </div>
    `;
};


// TODO: Create a Promise that simulates fetching user posts 
// - Should resolve after 1 second 
// - Return an array of post objects 
// - Each post should have: id, title, content, and userId 
// - If userId doesn't exist, reject with error 

function fetchUserPosts(userId) {
    return new Promise((resolve, reject) => {
        setTimeout (() => [
            { id: 1, userId: 111, title: "Ski Mask The Slump God", content: "Faucet Failure." },
            { id: 2, userId: 222, title: "Eminem", content: "The Real Slim Shady." },
            { id: 3, userId: 333, title: "Ice Cube", content: "It was a good day." },
        ]);

        const UserPosts = samplePosts.filter(post => post.userId === userId);
        if (UserPosts.length > 0) {
            resolve(userPosts);
        } else {
            reject(new Error("No posts found for user ID: ${userId}"));
        }
    }, 1500);
};

fetchUserPosts(222)
.then(posts => {
    console.log("Posts Fetched successfully:", posts);
})
.catch(error => {
    console.error("Eror fetching post:", error.message);
});


// TODO: Create a function that chains multiple Promises together 
// - First fetch user data 
// - Then fetch their posts 
// - Combine the data into a single object 
// - Handle any errors that occur in the chain 

function chainPromises(initialValue) {
    return Promise.resolve(initialValue)
    .then(result1 => {
        console.log("Step 1;", result1);
        return new Promise(resolve => setTimeout(() => resolve(result1 * 2), 500));
    })
    .then(result2 => {
        console.log("Step 2:", result2);
        return result2 + 10;
    })
    .catch(eror => {
        console.error("An error occured in the chain:", error);
        throw eror;
    });
}

chainPromises(10)
.then(finalResult => {
    console.log(finalResult);
})
.catch(err => {
    console.error("Caught error outside of the chain:", err);
})


// TODO: Convert the above Promise chain to use async/await 
// - Use try/catch for error handling 
// - Log each step of the process 
// - Return combined user and posts data 

async function fetchDataWithAsyncAwait(userId) {
    try {
        const userResponse = await fetch("/api/users/${userId}");
        if (!userResponse.ok) {
            throw new Error("HTTP error! Status: ${userResponse.status}");
        }
        const userData = await userResponse.json();

        const postResponse = await fetch("/api/posts?userId=${userId]");
        if (!postResponse.ok) {
            throw new Error("HTTP error! Status: ${postResponse.status}");
        }
        const postData = await postResponse.json();
        return { user: userData, posts: postsData };
      } catch (eror) {
        console.error("Error fetching data:", error);
        throw error;
      }
    }

// TODO: Create a function that fetches multiple users in parallel 
// - Take an array of userIds 
// - Fetch all users simultaneously using Promise.all 
// - Handle errors for individual user fetches 
// - Return array of successfully fetched users 

async function fetchUsersInParallel(userIds) {
    if (!Array.isArray(userIds) || userIds.length === 0) {
        console.warn("Invalid input.");
        return [];
    }

    const userFetchPromises = userIds.map(async (userId) => {
        try {
            const response = await fetch("https:/api.lutfeeya.com/users/${userId}");
            if (!response.ok) {
                throw new Error("Failed to fetch user ${userId}: ${response.statusText}");
            }
            const userData = await response.json();
            return { status: "fulfilled", value: userData };
          } catch (error) {
            console.error("Error fetching user ${userId}:", error.message);
            return { status: "rejected", reason: error };
          }
    });

    const results = await Promise.allSettled(userFetchPromises);

    const successfullyFetchedUsers = results
    .filter(result => result.status === "fulfilled")
    .map(result => result.value);

    return successfullyFetchedUsers;
}

const userIdsToFetch = ["user1", "user2", "user3",];

fetchUsersInParallel(userIdToFetch)
.then(user => {
    console.log("Successfully fetched users:", users);
})
.catch(error => {
    console.error("An error occured:", error);
});

// TODO: Create a function that fetches users and their posts in parallel 
// - Fetch user data for multiple users 
// - Once user data is received, fetch all their posts in parallel 
// - Combine user and posts data 
// - Handle errors appropriately 

async function fetchUsersAndPosts(userId) {
    const userPromises = userIds.map(userId =>
        fetch("https://jsonplaceholder.typicode.com/users/${userId}")
    );

    const postPromises = userIds.map(userId =>
        fetch("https://jsonplaceholder.typicode.com/users/${userId}/posts")
        .then(response => response.json())
    );

    try {
        const users = await Promise.all(userPromises);
        const posts = await Promise.all(postPromises);

        const usersWithPosts = user.map(user => {
            const userPosts = posts.flat().filter(post => post.userId === user,id);
            return {...user, posts: userPosts };
        });

        return userWithPosts:
      } catch (error) {
        console.error("Error fetching users and posts:", error);
        throw error;
    }
}

const targetUserIds = [1, 2, 3];

fetchUsersAndPosts(targetUserIds)
    .then(data => {
        console.log("Users with their posts:", data);
    })
    .catch(error => {
        console.error("Failed to fetch user data:", error);
    });


// TODO: Test success cases 
// - Test single user fetch 
// - Test multiple user fetch 
// - Test error handling

async function test() {
    console.log("Lets see if we can fetch this single user:");
    await fetchUsersAndPostsAsync(1);

    console.log("How about we try fetching multiple users at once:");
    const multipleUsers = await fetchMultipleUsers([1, 2, -1, 3]);
    console.log("Users that were fetched successfully:", multipleUsers);

    console.log("Now we fetch the users and their posts together:");
    const userAndPosts = await fetchUsersAndPostsInParallel([1, 2, 3]);
    console.log("Users and their posts:", userAndPosts);
}

test();