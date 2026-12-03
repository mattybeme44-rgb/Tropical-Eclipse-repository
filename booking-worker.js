export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/inquiry")
      return env.ASSETS.fetch(request);
    if (request.method !== "POST")
      return new Response(null, {status:405});
    try {
      const endpoint = "https:" +
        "//script.google.com/macros/s/" +
        "AKfycbxtgsbVi7ebnkMt0eFEY884LFp5jV4NUIT3_3mUr_3ntfuFeV_XdGkjdPRxGoEl8cWo/exec";
      const data = await request.formData();
      if (data.get("botcheck"))
        return Response.json({success:false},{status:400});
      const r = await fetch(endpoint, {
        method:"POST",
        body:new URLSearchParams(data)
      });
      const result = await r.json();
      return Response.json(result,{status:result.success?200:502});
    } catch {
      return Response.json({success:false},{status:502});
    }
  }
};
