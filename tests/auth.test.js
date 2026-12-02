import {test} from 'node:test';
import assert from 'node:assert/strict';
import {requireLogin,requireRole} from '../src/middleware/auth.js';
function check(middleware,user){let path=null,passed=false,message=null;middleware({session:{user},flash:(type,value)=>{message=value;}},{redirect:value=>{path=value;}},()=>{passed=true;});return {path,passed,message};}
test('anonymous users cannot enter dashboard',()=>assert.equal(check(requireLogin,null).path,'/login'));
test('authenticated users can enter dashboard',()=>assert.equal(check(requireLogin,{role_name:'user'}).passed,true));
test('anonymous users cannot enter admin routes',()=>assert.equal(check(requireRole('admin'),null).path,'/login'));
test('regular user redirected with message',()=>{const result=check(requireRole('admin'),{role_name:'user'});assert.equal(result.path,'/dashboard');assert.ok(result.message);assert.equal(result.passed,false);});
test('admin passes authorization',()=>assert.equal(check(requireRole('admin'),{role_name:'admin'}).passed,true));
