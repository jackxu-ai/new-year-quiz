// Only a CloudBase publishable key belongs here. No management or service keys.
const quizEndpoint='https://sleepy-salamander-d3dj3gb600325f.api.tcloudbasegateway.com/v1/rdb/rest/rpc/quiz2027_call';
const quizPublicKey='eyJhbGciOiJSUzI1NiIsImtpZCI6ImVkNTFiNzY4LTg4YWUtNGRmZi1hODZiLTVhMWUzODFlMDk4YSJ9.eyJpc3MiOiJodHRwczovL3NsZWVweS1zYWxhbWFuZGVyLWQzZGozZ2I2MDAzMjVmLmFwLXNoYW5naGFpLnRjYi1hcGkudGVuY2VudGNsb3VkYXBpLmNvbSIsInN1YiI6ImFub24iLCJhdWQiOiJzbGVlcHktc2FsYW1hbmRlci1kM2RqM2diNjAwMzI1ZiIsImV4cCI6NDA3MDkyNjUzMCwiaWF0IjoxNzk4Nzc5MzMwLCJub25jZSI6Ik8zd2owMlpBU0dxVlQwYnhCVGkxUXciLCJhdF9oYXNoIjoiTzN3ajAyWkFTR3FWVDBieEJUaTFRdyIsIm5hbWUiOiJBbm9ueW1vdXMiLCJzY29wZSI6ImFub255bW91cyIsInByb2plY3RfaWQiOiJzbGVlcHktc2FsYW1hbmRlci1kM2RqM2diNjAwMzI1ZiIsIm1ldGEiOnsicGxhdGZvcm0iOiJQdWJsaXNoYWJsZUtleSJ9LCJyb2xlIjoiYW5vbiIsImlzX2Fub255bW91cyI6dHJ1ZSwiYXBwX21ldGFkYXRhIjp7InByb3ZpZGVyIjoiYW5vbnltb3VzIiwicHJvdmlkZXJzIjpbImFub255bW91cyJdfSwidXNlcl9tZXRhZGF0YSI6eyJuYW1lIjoiQW5vbnltb3VzIn0sInVzZXJfdHlwZSI6IiIsImNsaWVudF90eXBlIjoiY2xpZW50X3VzZXIiLCJpc19zeXN0ZW1fYWRtaW4iOmZhbHNlfQ.25R8BNDZGJJ-yKheionUU18jiqqj0VO3O6nLLATF7BK3Wg4fic0AJJuUePEeOh8TfYU6CePDyBGY9ASHyX9bh70OnAWlcdqnZvx0ZyGvZLVGvpbawRLUP669gtBFJF_H9zjqBb9CP2xj9FcReO7vcLNW4eumdIEs6ikRomK-Vezs5Mulc9xK9HVJI9-0cMpdQJ5V0RP4UoM0Oe378S2cGTInwPDrEjeonD3I2kZWDMmM1ok1o7GGT7zr5XN870nzevHhZ6z4a2NDhE6Wkk1e-WsM7xwU4xy2el37kkXuoSStwT0WbtFKizHUx2Z_vHHlMdNucvOU8xlWLyyUrOMdpS3w4WUOQCmxGHfYmWe7qzFaB-jAYhxqiVAl69X7JuVq-pVVxadVHxyKaeXMfOtvIu_wFLUV5LPyUx24iHhMRzxIf4l49HXgJdY08NpKRaALh6UQgeJRCv9B4N0FeOzGXjYyxpt9QPoFDJMqJ1iV496O6jBZeVnsykbubIjJFEyA3_aKnEvxqsVIor-IHQKcMUB4q2h1_kgOVos8vkzs_ZhgMbBXm93Evr0WQ8pF5P3sbpnuKhzcFgbf6RU4fc5lCaYAR0uV6iW9qJ-l7uQmIqRnMVfbcdl9N7UdWybD9QGw_PBWZOcGOFCBNBxEI0XjkcmhBivVQLQlDBfwPFzJc0g';
function quizPhoto(data){
  return typeof data==='string'&&data.length<=10000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+={0,2}$/.test(data);
}
async function quizAPI(operation,payload={}){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try{
    const response=await fetch(quizEndpoint,{
      method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+quizPublicKey},
      body:JSON.stringify({operation,payload}),signal:controller.signal
    });
    if(!response.ok)throw new Error('服务暂时无法连接（HTTP '+response.status+'），请稍后重试。');
    const result=await response.json();
    if(result?.error){
      const err=new Error(result.error);err.code=result.code;throw err;
    }
    if(!result||operation==='leaderboard'&&!Array.isArray(result.entries))throw new Error('服务返回异常，请稍后重试。');
    return result;
  }finally{clearTimeout(timer)}
}
