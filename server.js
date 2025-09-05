import { serveDir } from '@std/http';
// import { serveDir } from 'jsr:@std/http/file-server';

Deno.serve(async (req) => {

  const kv = await Deno.openKv();
  // const result = await kv.set(["hoge"], { "fuga": "waiwai" });
  // console.log(result);

  const key = ["student", 1];
  const value = {
    name: "高橋"
  };
  const result = await kv.set(key, value);
  console.log(result);

  await kv.delete(["student", 1]);
  // URLのパスを取得
  const pathname = new URL(req.url).pathname;
  console.log(pathname);
  // パスが'/welcome-message'だったら「'jigインターンへようこそ！'」の文字を返す
  if (req.method === 'GET' && pathname === '/welcome-message') {
    return new Response('jig.jpインターンへようこそ！👍');
  }
  if (req.method === 'GET' && pathname === '/hello') {
    return new Response('こんにちは！');
  }

  if (req.method === 'POST' && pathname === "/post-score") {
    const data = await req.json();
    const timestamp = Date.now();
    const score = data.score
    console.log(data)
    try {
      const tmp = await kv.set(['SCORE',score,timestamp], { score, timestamp });
      console.log(tmp, "tmp")
    } catch (error) {
      console.log(error)
    }
    return new Response('POST successful', { status: 200 })
  }

  if (req.method === 'GET' && pathname === '/get-ranking') {
    const getData = await kv.list({prefix: ["SCORE"]},{reverse:true, limit:10});
    const data = []
    for await(const entry of getData){
      data.push(entry)
    }
    console.log(getData)
    return new Response(JSON.stringify(data), { status: 200 });
  }

  if(req.method === "DELETE" && pathname === "/all-delete"){
    const data = await kv.list({prefix:[]})
    console.log("delete")
    for await (const entry of data){
      const key = entry.key
      await kv.delete(key)
    }
    return new Response();
  }

  if(req.method === "GET" && pathname === "/ranking"){
    return Response.redirect(new URL('ranking.html', req.url),302)
  }

  if(req.method === "GET" && pathname === "/TOP"){
    return Response.redirect(new URL('/',req.url),302)
  }



  // publicフォルダ内にあるファイルを返す
  return serveDir(req, {
    fsRoot: 'src',
    urlRoot: '',
    showDirListing: true,
    enableCors: true,
  });
});
