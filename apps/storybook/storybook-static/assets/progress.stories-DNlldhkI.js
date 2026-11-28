import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Vt as r}from"./dist-Bm2S4ahA.js";var i,a,o,s,c,l;e((()=>{n(),i=t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Progress`,component:r,tags:[`autodocs`],argTypes:{value:{control:{type:`range`,min:0,max:100}}}},s={args:{value:60,className:`w-80`},play:async({canvas:e})=>{let t=e.getByRole(`progressbar`);await a(t).toBeInTheDocument(),await a(t).toHaveAttribute(`aria-valuenow`,`60`)}},c={name:`All states`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-4 w-80`,children:[(0,i.jsxs)(`div`,{className:`space-y-1`,children:[(0,i.jsx)(`p`,{className:`text-sm`,children:`0%`}),(0,i.jsx)(r,{value:0})]}),(0,i.jsxs)(`div`,{className:`space-y-1`,children:[(0,i.jsx)(`p`,{className:`text-sm`,children:`33%`}),(0,i.jsx)(r,{value:33})]}),(0,i.jsxs)(`div`,{className:`space-y-1`,children:[(0,i.jsx)(`p`,{className:`text-sm`,children:`66%`}),(0,i.jsx)(r,{value:66})]}),(0,i.jsxs)(`div`,{className:`space-y-1`,children:[(0,i.jsx)(`p`,{className:`text-sm`,children:`100%`}),(0,i.jsx)(r,{value:100})]})]})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: 60,
    className: "w-80"
  },
  play: async ({
    canvas
  }) => {
    const bar = canvas.getByRole("progressbar");
    await expect(bar).toBeInTheDocument();
    await expect(bar).toHaveAttribute("aria-valuenow", "60");
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "All states",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-4 w-80">
      <div className="space-y-1">
        <p className="text-sm">0%</p>
        <Progress value={0} />
      </div>
      <div className="space-y-1">
        <p className="text-sm">33%</p>
        <Progress value={33} />
      </div>
      <div className="space-y-1">
        <p className="text-sm">66%</p>
        <Progress value={66} />
      </div>
      <div className="space-y-1">
        <p className="text-sm">100%</p>
        <Progress value={100} />
      </div>
    </div>
}`,...c.parameters?.docs?.source}}},l=[`Default`,`AllStates`]}))();export{c as AllStates,s as Default,l as __namedExportsOrder,o as default};