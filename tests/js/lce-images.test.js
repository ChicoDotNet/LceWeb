import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
const root="src/LceWeb.Api/wwwroot";
const names={"AM_denmark-logo.png":"2be67c48fa871249cf7466ca28b076fe74cef6173ec0c579293815d1c541f48a","Dometic-logo.png":"59302973d712818caa03f1b3db761547ee4ac2b07d9781d8287b545f0369f897","LCE-logo.png":"ecf69b351f87703901fd98977a88f37557996f39d8f8c7f2fe3a94f50bbd12a1","RICOM-logo.png":"9e2c66056bf19815f6cb397bbf3ad1a231a313ea41b0b5a7ad7784e686ee19c8"};
test("original logos are local and byte-identical",()=>{
  for(const [name,hash] of Object.entries(names)) {
    const bytes=fs.readFileSync(path.join(root,"img",name));
    assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
    assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"),hash);
  }
  for(const locale of ["","en","fr","pt"]){
    const html=fs.readFileSync(path.join(root,locale,"index.html"),"utf8");
    for(const name of Object.keys(names)) assert.ok(html.includes('src="/img/'+name+'"'),locale+"/"+name);
    assert.ok(html.includes('"logo":"https://lce.com.mx/img/LCE-logo.png"'));
  }
  function visit(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())visit(p);else if(/\.(html|css|js)$/i.test(e.name))assert.doesNotMatch(fs.readFileSync(p,"utf8"),/\/wp-content\/uploads\//i,p);}}
  visit(root);
});
