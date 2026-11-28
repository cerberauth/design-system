import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Kn as r}from"./dist-Bm2S4ahA.js";import{b as i,i as a,m as o,t as s}from"./lucide-react-DMIQHxpL.js";var c,l,u,d,f,p,m,h;e((()=>{n(),s(),c=t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/Toggle`,component:r,tags:[`autodocs`],parameters:{controls:{disable:!0}}},d={render:()=>(0,c.jsx)(r,{"aria-label":`Toggle bold`,children:(0,c.jsx)(i,{className:`size-4`})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Toggle bold`});await l(n).toHaveAttribute(`aria-pressed`,`false`),await t.click(n),await l(n).toHaveAttribute(`aria-pressed`,`true`),await t.click(n),await l(n).toHaveAttribute(`aria-pressed`,`false`)}},f={render:()=>(0,c.jsxs)(r,{children:[(0,c.jsx)(i,{className:`size-4`}),`Bold`]})},p={name:`All variants`,render:()=>(0,c.jsxs)(`div`,{className:`flex gap-2`,children:[(0,c.jsx)(r,{variant:`default`,"aria-label":`Bold`,children:(0,c.jsx)(i,{className:`size-4`})}),(0,c.jsx)(r,{variant:`outline`,"aria-label":`Italic`,children:(0,c.jsx)(o,{className:`size-4`})})]})},m={render:()=>(0,c.jsxs)(`div`,{className:`flex gap-1 border rounded-md p-1 w-fit`,children:[(0,c.jsx)(r,{size:`sm`,"aria-label":`Bold`,children:(0,c.jsx)(i,{className:`size-4`})}),(0,c.jsx)(r,{size:`sm`,"aria-label":`Italic`,children:(0,c.jsx)(o,{className:`size-4`})}),(0,c.jsx)(r,{size:`sm`,"aria-label":`Underline`,children:(0,c.jsx)(a,{className:`size-4`})})]})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Toggle aria-label="Toggle bold">
      <Bold className="size-4" />
    </Toggle>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const toggle = canvas.getByRole("button", {
      name: "Toggle bold"
    });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Toggle>
      <Bold className="size-4" />
      Bold
    </Toggle>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "All variants",
  render: () => <div className="flex gap-2">
      <Toggle variant="default" aria-label="Bold">
        <Bold className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Italic">
        <Italic className="size-4" />
      </Toggle>
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-1 border rounded-md p-1 w-fit">
      <Toggle size="sm" aria-label="Bold">
        <Bold className="size-4" />
      </Toggle>
      <Toggle size="sm" aria-label="Italic">
        <Italic className="size-4" />
      </Toggle>
      <Toggle size="sm" aria-label="Underline">
        <Underline className="size-4" />
      </Toggle>
    </div>
}`,...m.parameters?.docs?.source}}},h=[`Default`,`WithText`,`AllVariants`,`Toolbar`]}))();export{p as AllVariants,d as Default,m as Toolbar,f as WithText,h as __namedExportsOrder,u as default};