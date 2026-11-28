import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,vt as r}from"./dist-Bm2S4ahA.js";var i,a,o,s,c,l,u,d,f,p;e((()=>{n(),i=t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Input`,component:r,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Label rendered above the input`},error:{control:`text`,description:`Error message rendered below the input`},placeholder:{control:`text`,description:`Placeholder text`},disabled:{control:`boolean`,description:`Disables the input`},type:{control:`select`,options:[`text`,`email`,`password`,`number`,`search`,`url`,`tel`],description:`HTML input type`}},args:{placeholder:`Enter text...`,type:`text`,disabled:!1}},s={play:async({canvas:e,userEvent:t})=>{let n=e.getByPlaceholderText(`Enter text...`);await t.type(n,`Hello world`),await a(n).toHaveValue(`Hello world`)}},c={args:{label:`Email address`,placeholder:`you@example.com`,type:`email`}},l={args:{label:`Email address`,placeholder:`you@example.com`,type:`email`,error:`Please enter a valid email address.`}},u={args:{label:`Username`,placeholder:`johndoe`,disabled:!0},play:async({canvas:e})=>{await a(e.getByPlaceholderText(`johndoe`)).toBeDisabled()}},d={args:{label:`Password`,placeholder:`••••••••`,type:`password`}},f={name:`All States`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-6 p-4 w-80`,children:[(0,i.jsx)(r,{label:`Default`,placeholder:`Enter text...`}),(0,i.jsx)(r,{label:`With value`,placeholder:`hello@cerberauth.com`,defaultValue:`hello@cerberauth.com`}),(0,i.jsx)(r,{label:`With error`,placeholder:`you@example.com`,defaultValue:`not-an-email`,error:`Please enter a valid email.`,type:`email`}),(0,i.jsx)(r,{label:`Disabled`,placeholder:`Cannot edit`,disabled:!0})]}),play:async({canvas:e})=>{await a(e.getByPlaceholderText(`hello@cerberauth.com`)).toHaveValue(`hello@cerberauth.com`),await a(e.getByPlaceholderText(`Cannot edit`)).toBeDisabled()}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    const input = canvas.getByPlaceholderText("Enter text...");
    await userEvent.type(input, "Hello world");
    await expect(input).toHaveValue("Hello world");
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Email address",
    placeholder: "you@example.com",
    type: "email"
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
    error: "Please enter a valid email address."
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Username",
    placeholder: "johndoe",
    disabled: true
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByPlaceholderText("johndoe")).toBeDisabled();
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Password",
    placeholder: "••••••••",
    type: "password"
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "All States",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-6 p-4 w-80">
      <Input label="Default" placeholder="Enter text..." />
      <Input label="With value" placeholder="hello@cerberauth.com" defaultValue="hello@cerberauth.com" />
      <Input label="With error" placeholder="you@example.com" defaultValue="not-an-email" error="Please enter a valid email." type="email" />
      <Input label="Disabled" placeholder="Cannot edit" disabled />
    </div>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByPlaceholderText("hello@cerberauth.com")).toHaveValue("hello@cerberauth.com");
    await expect(canvas.getByPlaceholderText("Cannot edit")).toBeDisabled();
  }
}`,...f.parameters?.docs?.source}}},p=[`Default`,`WithLabel`,`WithError`,`Disabled`,`Password`,`AllStates`]}))();export{f as AllStates,s as Default,u as Disabled,d as Password,l as WithError,c as WithLabel,p as __namedExportsOrder,o as default};