export default {
  fetch(request) {
    const url = new URL(request.url)
    const path = url.pathname === '/' ? '/' : url.pathname
    return Response.redirect(`https://zedranvan.github.io/katzenkopf-blog${path}${url.search}`, 301)
  },
}
