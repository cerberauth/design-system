import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,b as r}from"./dist-Bm2S4ahA.js";var i,a,o,s,c,l,u,d,f,p;e((()=>{n(),i=t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Badge`,component:r,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`destructive`,`outline`],description:`Visual style of the badge`},children:{control:`text`,description:`Badge label`}},args:{children:`Badge`,variant:`default`}},s={play:async({canvas:e})=>{let t=e.getByText(`Badge`);await a(t).toBeInTheDocument(),await a(t).toHaveAttribute(`data-slot`,`badge`)}},c={args:{variant:`secondary`}},l={args:{variant:`destructive`,children:`Error`}},u={args:{variant:`outline`}},d={name:`All Variants`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-wrap gap-3 items-center p-4`,children:[(0,i.jsx)(r,{variant:`default`,children:`Default`}),(0,i.jsx)(r,{variant:`secondary`,children:`Secondary`}),(0,i.jsx)(r,{variant:`destructive`,children:`Destructive`}),(0,i.jsx)(r,{variant:`outline`,children:`Outline`})]})},f={name:`Usage Examples`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-wrap gap-3 items-center p-4`,children:[(0,i.jsx)(r,{variant:`default`,children:`New`}),(0,i.jsx)(r,{variant:`secondary`,children:`Beta`}),(0,i.jsx)(r,{variant:`destructive`,children:`Deprecated`}),(0,i.jsx)(r,{variant:`outline`,children:`v1.2.0`}),(0,i.jsx)(r,{variant:`secondary`,children:`In review`}),(0,i.jsx)(r,{variant:`default`,children:`Published`})]})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    const badge = canvas.getByText("Badge");
    await expect(badge).toBeInTheDocument();
    await expect(badge).toHaveAttribute("data-slot", "badge");
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary"
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "destructive",
    children: "Error"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "All Variants",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-3 items-center p-4">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Usage Examples",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-3 items-center p-4">
      <Badge variant="default">New</Badge>
      <Badge variant="secondary">Beta</Badge>
      <Badge variant="destructive">Deprecated</Badge>
      <Badge variant="outline">v1.2.0</Badge>
      <Badge variant="secondary">In review</Badge>
      <Badge variant="default">Published</Badge>
    </div>
}`,...f.parameters?.docs?.source}}},p=[`Default`,`Secondary`,`Destructive`,`Outline`,`AllVariants`,`UsageExamples`]}))();export{d as AllVariants,s as Default,l as Destructive,u as Outline,c as Secondary,f as UsageExamples,p as __namedExportsOrder,o as default};