import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,en as r}from"./dist-Bm2S4ahA.js";var i,a,o,s,c,l;e((()=>{n(),i=t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Separator`,component:r,tags:[`autodocs`],parameters:{controls:{disable:!0}}},s={render:()=>(0,i.jsxs)(`div`,{className:`w-80`,children:[(0,i.jsxs)(`div`,{className:`space-y-1`,children:[(0,i.jsx)(`h4`,{className:`text-sm font-medium`,children:`Design System`}),(0,i.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`An open-source UI component library.`})]}),(0,i.jsx)(r,{className:`my-4`}),(0,i.jsxs)(`div`,{className:`flex h-5 items-center gap-4 text-sm`,children:[(0,i.jsx)(`span`,{children:`Blog`}),(0,i.jsx)(r,{orientation:`vertical`}),(0,i.jsx)(`span`,{children:`Docs`}),(0,i.jsx)(r,{orientation:`vertical`}),(0,i.jsx)(`span`,{children:`Source`})]})]}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-slot="separator"]`);await a(t.length).toBe(3),await a(t[0]).toHaveAttribute(`data-orientation`,`horizontal`),await a(t[1]).toHaveAttribute(`data-orientation`,`vertical`)}},c={render:()=>(0,i.jsxs)(`div`,{className:`flex h-10 items-center gap-4 text-sm`,children:[(0,i.jsx)(`span`,{children:`Home`}),(0,i.jsx)(r,{orientation:`vertical`}),(0,i.jsx)(`span`,{children:`About`}),(0,i.jsx)(r,{orientation:`vertical`}),(0,i.jsx)(`span`,{children:`Contact`})]})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-80">
      <div className="space-y-1">
        <h4 className="text-sm font-medium">Design System</h4>
        <p className="text-sm text-muted-foreground">
          An open-source UI component library.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const separators = canvasElement.querySelectorAll('[data-slot="separator"]');
    await expect(separators.length).toBe(3);
    await expect(separators[0]).toHaveAttribute("data-orientation", "horizontal");
    await expect(separators[1]).toHaveAttribute("data-orientation", "vertical");
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex h-10 items-center gap-4 text-sm">
      <span>Home</span>
      <Separator orientation="vertical" />
      <span>About</span>
      <Separator orientation="vertical" />
      <span>Contact</span>
    </div>
}`,...c.parameters?.docs?.source}}},l=[`Horizontal`,`Vertical`]}))();export{s as Horizontal,c as Vertical,l as __namedExportsOrder,o as default};