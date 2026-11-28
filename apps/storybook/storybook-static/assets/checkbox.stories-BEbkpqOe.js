import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,F as r,bt as i}from"./dist-Bm2S4ahA.js";var a,o,s,c,l,u,d,f;e((()=>{n(),a=t(),{expect:o}=__STORYBOOK_MODULE_TEST__,s={title:`Components/Checkbox`,component:r,tags:[`autodocs`],parameters:{controls:{disable:!0}}},c={render:()=>(0,a.jsx)(r,{id:`default`,"aria-label":`Default checkbox`}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`checkbox`);await o(n).toHaveAttribute(`aria-checked`,`false`),await t.click(n),await o(n).toHaveAttribute(`aria-checked`,`true`),await t.click(n),await o(n).toHaveAttribute(`aria-checked`,`false`)}},l={render:()=>(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(r,{id:`terms`}),(0,a.jsx)(i,{htmlFor:`terms`,children:`Accept terms and conditions`})]})},u={render:()=>(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(r,{id:`checked`,defaultChecked:!0}),(0,a.jsx)(i,{htmlFor:`checked`,children:`Notifications enabled`})]}),play:async({canvas:e})=>{await o(e.getByRole(`checkbox`,{name:`Notifications enabled`})).toHaveAttribute(`aria-checked`,`true`)}},d={render:()=>(0,a.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(r,{id:`disabled`,disabled:!0}),(0,a.jsx)(i,{htmlFor:`disabled`,className:`opacity-50`,children:`Disabled unchecked`})]}),(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(r,{id:`disabled-checked`,disabled:!0,defaultChecked:!0}),(0,a.jsx)(i,{htmlFor:`disabled-checked`,className:`opacity-50`,children:`Disabled checked`})]})]})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Checkbox id="default" aria-label="Default checkbox" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    const checkbox = canvas.getByRole("checkbox");
    await expect(checkbox).toHaveAttribute("aria-checked", "false");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "false");
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2">
      <Checkbox id="checked" defaultChecked />
      <Label htmlFor="checked">Notifications enabled</Label>
    </div>,
  play: async ({
    canvas
  }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Notifications enabled"
    });
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="disabled" disabled />
        <Label htmlFor="disabled" className="opacity-50">Disabled unchecked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked" className="opacity-50">Disabled checked</Label>
      </div>
    </div>
}`,...d.parameters?.docs?.source}}},f=[`Default`,`WithLabel`,`Checked`,`Disabled`]}))();export{u as Checked,c as Default,d as Disabled,l as WithLabel,f as __namedExportsOrder,s as default};