import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Zn as r,z as i}from"./dist-Bm2S4ahA.js";var a,o,s,c,l,u;e((()=>{n(),a=t(),{expect:o}=__STORYBOOK_MODULE_TEST__,s={title:`Components/CopyButton`,component:i,tags:[`autodocs`],decorators:[e=>(0,a.jsx)(r,{children:(0,a.jsx)(e,{})})],parameters:{controls:{disable:!0}}},c={render:()=>(0,a.jsx)(i,{value:`npm install @cerberauth/ui`,label:`Copy install command`}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Copy install command`});await t.click(n),await o(n).toBeInTheDocument()}},l={name:`In context`,render:()=>(0,a.jsxs)(`div`,{className:`flex items-center gap-2 rounded-md border bg-muted px-3 py-2 font-mono text-sm`,children:[(0,a.jsx)(`span`,{children:`npm install @cerberauth/ui`}),(0,a.jsx)(i,{value:`npm install @cerberauth/ui`})]})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <CopyButton value="npm install @cerberauth/ui" label="Copy install command" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    const button = canvas.getByRole("button", {
      name: "Copy install command"
    });
    // The test runner doesn't grant clipboard permissions, so this only
    // verifies the click is handled without throwing and the button
    // remains in the document — clipboard-write success is exercised by
    // the browser, not by this environment.
    await userEvent.click(button);
    await expect(button).toBeInTheDocument();
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "In context",
  render: () => <div className="flex items-center gap-2 rounded-md border bg-muted px-3 py-2 font-mono text-sm">
      <span>npm install @cerberauth/ui</span>
      <CopyButton value="npm install @cerberauth/ui" />
    </div>
}`,...l.parameters?.docs?.source}}},u=[`Default`,`InContext`]}))();export{c as Default,l as InContext,u as __namedExportsOrder,s as default};