import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Ln as r,bt as i}from"./dist-Bm2S4ahA.js";var a,o,s,c,l,u,d;e((()=>{n(),a=t(),{expect:o}=__STORYBOOK_MODULE_TEST__,s={title:`Components/Textarea`,component:r,tags:[`autodocs`],parameters:{controls:{disable:!0}}},c={render:()=>(0,a.jsx)(r,{placeholder:`Type your message here.`,className:`w-80`}),play:async({canvas:e,userEvent:t})=>{let n=e.getByPlaceholderText(`Type your message here.`);await t.type(n,`Hello there`),await o(n).toHaveValue(`Hello there`)}},l={render:()=>(0,a.jsxs)(`div`,{className:`flex flex-col gap-2 w-80`,children:[(0,a.jsx)(i,{htmlFor:`message`,children:`Message`}),(0,a.jsx)(r,{id:`message`,placeholder:`Type your message here.`})]})},u={render:()=>(0,a.jsx)(r,{placeholder:`This is disabled`,disabled:!0,className:`w-80`})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Textarea placeholder="Type your message here." className="w-80" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    const textarea = canvas.getByPlaceholderText("Type your message here.");
    await userEvent.type(textarea, "Hello there");
    await expect(textarea).toHaveValue("Hello there");
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-2 w-80">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Type your message here." />
    </div>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Textarea placeholder="This is disabled" disabled className="w-80" />
}`,...u.parameters?.docs?.source}}},d=[`Default`,`WithLabel`,`Disabled`]}))();export{c as Default,u as Disabled,l as WithLabel,d as __namedExportsOrder,s as default};