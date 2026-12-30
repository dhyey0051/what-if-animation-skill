import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validatePhoneState,drawPhoneScreen,buildPhoneProp} from '../assets/phone/phone_ui.js';
const states=JSON.parse(fs.readFileSync(new URL('../examples/phone-states.json',import.meta.url),'utf8'));
test('all fictional sample states pass validation',()=>{
  assert.equal(Object.keys(states).length,17);
  for(const state of Object.values(states)) assert.equal(validatePhoneState(state),state);
});
test('reject invalid time, battery, signal, app and state',()=>{
  const base=states['scene-text'];
  for(const patch of [{time:'99:99'},{battery:125},{battery:-1},{signal:5},
    {style:'unknown'},{app:'invalid'},{messages:[]},{wifi:'yes'}])
    assert.throws(()=>validatePhoneState({...base,...patch}));
  assert.throws(()=>validatePhoneState({...states.recording,style:'instagram'}));
});
test('reject invalid chat message or voice note',()=>{
  const base=states['scene-text'];
  for(const patch of [{direction:'bad'},{time:'bad'},{body:''},{kind:'voice',duration:'999:99'}])
    assert.throws(()=>validatePhoneState({...base,messages:[{...base.messages[0],...patch}]}));
});
test('reject invalid canvas or missing registry state',()=>{
  assert.throws(()=>drawPhoneScreen({image:{}},states['scene-text']));
  assert.throws(()=>drawPhoneScreen({},'missing',states));
  assert.equal(typeof buildPhoneProp,'function');
});
