import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Ht as r,Ut as i,bt as a}from"./dist-Bm2S4ahA.js";var o,s,c,l,u,d;e((()=>{n(),o=t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/RadioGroup`,component:r,tags:[`autodocs`],parameters:{controls:{disable:!0}}},l={render:()=>(0,o.jsxs)(r,{defaultValue:`option-1`,children:[(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(i,{value:`option-1`,id:`opt1`}),(0,o.jsx)(a,{htmlFor:`opt1`,children:`Option 1`})]}),(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(i,{value:`option-2`,id:`opt2`}),(0,o.jsx)(a,{htmlFor:`opt2`,children:`Option 2`})]}),(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(i,{value:`option-3`,id:`opt3`}),(0,o.jsx)(a,{htmlFor:`opt3`,children:`Option 3`})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`radio`,{name:`Option 1`}),r=e.getByRole(`radio`,{name:`Option 2`});await s(n).toHaveAttribute(`aria-checked`,`true`),await s(r).toHaveAttribute(`aria-checked`,`false`),await t.click(r),await s(r).toHaveAttribute(`aria-checked`,`true`),await s(n).toHaveAttribute(`aria-checked`,`false`)}},u={render:()=>(0,o.jsxs)(r,{defaultValue:`card`,className:`flex gap-6`,children:[(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(i,{value:`card`,id:`card`}),(0,o.jsx)(a,{htmlFor:`card`,children:`Card`})]}),(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(i,{value:`paypal`,id:`paypal`}),(0,o.jsx)(a,{htmlFor:`paypal`,children:`PayPal`})]}),(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(i,{value:`apple`,id:`apple`}),(0,o.jsx)(a,{htmlFor:`apple`,children:`Apple Pay`})]})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup defaultValue="option-1">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-1" id="opt1" />
        <Label htmlFor="opt1">Option 1</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-2" id="opt2" />
        <Label htmlFor="opt2">Option 2</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-3" id="opt3" />
        <Label htmlFor="opt3">Option 3</Label>
      </div>
    </RadioGroup>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const option1 = canvas.getByRole("radio", {
      name: "Option 1"
    });
    const option2 = canvas.getByRole("radio", {
      name: "Option 2"
    });
    await expect(option1).toHaveAttribute("aria-checked", "true");
    await expect(option2).toHaveAttribute("aria-checked", "false");
    await userEvent.click(option2);
    await expect(option2).toHaveAttribute("aria-checked", "true");
    await expect(option1).toHaveAttribute("aria-checked", "false");
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup defaultValue="card" className="flex gap-6">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="card" id="card" />
        <Label htmlFor="card">Card</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="paypal" id="paypal" />
        <Label htmlFor="paypal">PayPal</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="apple" id="apple" />
        <Label htmlFor="apple">Apple Pay</Label>
      </div>
    </RadioGroup>
}`,...u.parameters?.docs?.source}}},d=[`Default`,`Horizontal`]}))();export{l as Default,u as Horizontal,d as __namedExportsOrder,c as default};