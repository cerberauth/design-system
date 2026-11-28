import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,F as r,bt as i,vt as a}from"./dist-Bm2S4ahA.js";var o,s,c,l,u,d,f;e((()=>{n(),o=t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/Label`,component:i,tags:[`autodocs`],parameters:{controls:{disable:!0}}},l={render:()=>(0,o.jsx)(i,{htmlFor:`email`,children:`Email address`}),play:async({canvas:e})=>{let t=e.getByText(`Email address`);await s(t).toBeInTheDocument(),await s(t).toHaveAttribute(`for`,`email`)}},u={name:`With input`,render:()=>(0,o.jsxs)(`div`,{className:`flex flex-col gap-2 w-72`,children:[(0,o.jsx)(i,{htmlFor:`email-field`,children:`Email`}),(0,o.jsx)(a,{id:`email-field`,type:`email`,placeholder:`you@example.com`})]}),play:async({canvas:e})=>{await s(e.getByLabelText(`Email`)).toBeInTheDocument()}},d={name:`With checkbox`,render:()=>(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(r,{id:`accept`}),(0,o.jsx)(i,{htmlFor:`accept`,children:`I agree to the terms of service`})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Label htmlFor="email">Email address</Label>,
  play: async ({
    canvas
  }) => {
    const label = canvas.getByText("Email address");
    await expect(label).toBeInTheDocument();
    await expect(label).toHaveAttribute("for", "email");
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "With input",
  render: () => <div className="flex flex-col gap-2 w-72">
      <Label htmlFor="email-field">Email</Label>
      <Input id="email-field" type="email" placeholder="you@example.com" />
    </div>,
  play: async ({
    canvas
  }) => {
    // Associated via htmlFor/id, so the input must be reachable by its label text.
    await expect(canvas.getByLabelText("Email")).toBeInTheDocument();
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "With checkbox",
  render: () => <div className="flex items-center gap-2">
      <Checkbox id="accept" />
      <Label htmlFor="accept">I agree to the terms of service</Label>
    </div>
}`,...d.parameters?.docs?.source}}},f=[`Default`,`WithInput`,`WithCheckbox`]}))();export{l as Default,d as WithCheckbox,u as WithInput,f as __namedExportsOrder,c as default};