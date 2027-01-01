// Chuyển hướng địa chỉ cũ (workers.dev) và www sang tên miền chính.
const MAIN_HOST = "bacsitranvanhoang.com.vn";
const OLD_HOSTS = new Set(["bacsihoang.buudien.workers.dev", "www." + MAIN_HOST]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Giữ file xác minh Google ở địa chỉ cũ để Search Console còn nhận chủ sở hữu.
    const isGoogleVerify = /^\/google[0-9a-f]+(\.html)?$/.test(url.pathname);
    if (OLD_HOSTS.has(url.hostname) && !isGoogleVerify) {
      url.protocol = "https:";
      url.hostname = MAIN_HOST;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
