export async function getRedditPosts(
  subredditName: string,
  limit: number = 10,
  after?: string
) {
  const url = `/reddit/r/${subredditName}.json?limit=${limit}${
    after ? `&after=${after}` : ""
  }`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.error(error);
  }
}
