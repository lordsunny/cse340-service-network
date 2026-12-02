import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createVolunteerHandlers} from '../src/controllers/volunteer-actions.js';
const run = async (joining, {id='7',returnTo='',exists=true,changed=true}={}) => {
    const calls=[];
    const handlers=createVolunteerHandlers({getProjectDetails:async()=>exists,addVolunteer:async(...args)=>{calls.push(args);return changed;},removeVolunteer:async(...args)=>{calls.push(args);return changed;}});
    const req={params:{id},session:{user:{user_id:3}},body:{returnTo,user_id:999},flash:(type,msg)=>calls.push([type,msg])};
    const res={redirect:(status,url)=>calls.push([status,url]),status:status=>{calls.push(status);return res;},render:()=>{}};
    await handlers[joining?'processVolunteerSignup':'processVolunteerRemoval'](req,res,error=>{throw error;});
    return calls;
};
test('signup uses authenticated ID and redirects to project',async()=>{const c=await run(true);assert.deepEqual(c[0],[3,'7']);assert.deepEqual(c.at(-1),[303,'/project/7']);});
test('duplicate signup is handled',async()=>assert.match((await run(true,{changed:false}))[1][1],/already/));
test('removal from dashboard redirects to dashboard',async()=>assert.deepEqual((await run(false,{returnTo:'dashboard'})).at(-1),[303,'/dashboard']));
test('removal from details uses session ID',async()=>assert.deepEqual((await run(false))[0],[3,'7']));
test('invalid project ID rejected',async()=>assert.deepEqual(await run(true,{id:'bad'}),[404]));
test('missing project rejected',async()=>assert.deepEqual(await run(false,{exists:false}),[404]));
test('arbitrary redirect rejected',async()=>assert.deepEqual((await run(false,{returnTo:'https://example.com'})).at(-1),[303,'/project/7']));
