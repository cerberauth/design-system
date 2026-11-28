import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,bt as r,wn as i}from"./dist-Bm2S4ahA.js";var a,o,s,c,l,u,d,f;e((()=>{n(),a=t(),{expect:o}=__STORYBOOK_MODULE_TEST__,s={title:`Components/Switch`,component:i,tags:[`autodocs`],parameters:{controls:{disable:!0}}},c={render:()=>(0,a.jsx)(i,{"aria-label":`Default switch`}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`switch`);await o(n).toHaveAttribute(`aria-checked`,`false`),await t.click(n),await o(n).toHaveAttribute(`aria-checked`,`true`),await t.click(n),await o(n).toHaveAttribute(`aria-checked`,`false`)}},l={render:()=>(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(i,{id:`airplane-mode`}),(0,a.jsx)(r,{htmlFor:`airplane-mode`,children:`Airplane mode`})]})},u={render:()=>(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(i,{id:`notifications`,defaultChecked:!0}),(0,a.jsx)(r,{htmlFor:`notifications`,children:`Enable notifications`})]})},d={render:()=>(0,a.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(i,{id:`d1`,disabled:!0}),(0,a.jsx)(r,{htmlFor:`d1`,className:`opacity-50`,children:`Disabled off`})]}),(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(i,{id:`d2`,disabled:!0,defaultChecked:!0}),(0,a.jsx)(r,{htmlFor:`d2`,className:`opacity-50`,children:`Disabled on`})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`switch`,{name:`Disabled off`}),r=e.getByRole(`switch`,{name:`Disabled on`});await o(n).toBeDisabled(),await o(r).toBeDisabled(),await t.click(n),await o(n).toHaveAttribute(`aria-checked`,`false`)}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Switch aria-label="Default switch" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    const toggle = canvas.getByRole("switch");
    await expect(toggle).toHaveAttribute("aria-checked", "false");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "false");
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane mode</Label>
    </div>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2">
      <Switch id="notifications" defaultChecked />
      <Label htmlFor="notifications">Enable notifications</Label>
    </div>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Switch id="d1" disabled />
        <Label htmlFor="d1" className="opacity-50">Disabled off</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="d2" disabled defaultChecked />
        <Label htmlFor="d2" className="opacity-50">Disabled on</Label>
      </div>
    </div>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const off = canvas.getByRole("switch", {
      name: "Disabled off"
    });
    const on = canvas.getByRole("switch", {
      name: "Disabled on"
    });
    await expect(off).toBeDisabled();
    await expect(on).toBeDisabled();

    // Clicking a disabled switch must not change its state.
    await userEvent.click(off);
    await expect(off).toHaveAttribute("aria-checked", "false");
  }
}`,...d.parameters?.docs?.source}}},f=[`Default`,`WithLabel`,`Checked`,`Disabled`]}))();export{u as Checked,c as Default,d as Disabled,l as WithLabel,f as __namedExportsOrder,s as default};