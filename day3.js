// Day 3: GitHub User Finder
// CodeBySajib - JavaScript Daily Learning

const API_URL = "https://api.github.com/users";

// Fetch GitHub User Data
const getGitHubUser = async (username) => {
  try {
    console.log("Loading user data...");
    
    const response = await fetch(`${API_URL}/${username}`);
    
    // Handle HTTP Errors
    if (!response.ok) {
      throw new Error(`User not found! Status: ${response.status}`);
    }
    
    const user = await response.json();
    
    // Display User Information
    console.log("\n--- GitHub User Profile ---");
    
    console.log(`Name: ${user.name || "Not Available"}`);
    console.log(`Username: ${user.login}`);
    console.log(`Bio: ${user.bio || "No Bio Available"}`);
    console.log(`Location: ${user.location || "Not Available"}`);
    console.log(`Public Repositories: ${user.public_repos}`);
    console.log(`Followers: ${user.followers}`);
    console.log(`Following: ${user.following}`);
    console.log(`Profile URL: ${user.html_url}`);
    
    return user;
  } catch (error) {
    console.error("Error:", error.message);
  }
};

// Call the Function
getGitHubUser("octocat");