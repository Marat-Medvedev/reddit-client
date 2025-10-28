export async function getRedditPosts(subredditName: string) {
    const url = `/reddit/r/${subredditName}.json`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
  
      const result = await response.json();
      const titles = result.data.children.slice(0, 3).map((post: any) => post.data.title);
      console.log(titles);
    } catch (error) {
      console.error(error.message);
    }
  }

  