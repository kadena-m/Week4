
document.getElementById("searchForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const result = document.getElementById("result");

    result.textContent = "検索中...";

    try {
        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("ユーザーが見つかりませんでした。");
            }
            throw new Error("情報を取得できませんでした。");
        }

        const user = await response.json();

        result.innerHTML = "";

        const image = document.createElement("img");
        image.src = user.avatar_url;
        image.alt = "プロフィール画像";

        const name = document.createElement("h3");
        name.textContent = user.name || user.login;

        const account = document.createElement("p");
        account.textContent = `ユーザー名：${user.login}`;

        const followers = document.createElement("p");
        followers.textContent = `フォロワー数：${user.followers}`;

        const repositories = document.createElement("p");
        repositories.textContent = `公開リポジトリ数：${user.public_repos}`;

        const link = document.createElement("a");
        link.href = user.html_url;
        link.textContent = "GitHubプロフィールを見る";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        result.append(image, name, account, followers, repositories, link);

    } catch (error) {
        result.textContent = error.message;
    }
});