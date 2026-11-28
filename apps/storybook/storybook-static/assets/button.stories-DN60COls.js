import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,O as r}from"./dist-Bm2S4ahA.js";var i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;e((()=>{n(),i=t(),{expect:a,fireEvent:o,fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/Button`,component:r,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`outline`,`secondary`,`ghost`,`destructive`,`link`],description:`Visual style of the button`},size:{control:`select`,options:[`default`,`sm`,`lg`,`icon`],description:`Size of the button`},disabled:{control:`boolean`,description:`Disables the button`},children:{control:`text`,description:`Button label`},asChild:{control:!1,description:`Render as child element via Radix Slot`}},args:{children:`Button`,variant:`default`,size:`default`,disabled:!1,onClick:s()}},l={play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Button`});await t.click(r),await a(n.onClick).toHaveBeenCalledOnce()}},u={args:{variant:`outline`}},d={args:{variant:`ghost`}},f={args:{variant:`destructive`}},p={args:{size:`sm`}},m={args:{size:`lg`}},h={args:{disabled:!0},play:async({canvas:e,args:t})=>{let n=e.getByRole(`button`,{name:`Button`});await a(n).toBeDisabled(),await o.click(n),await a(t.onClick).not.toHaveBeenCalled()}},g={name:`All Variants`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-wrap gap-3 items-center p-4`,children:[(0,i.jsx)(r,{variant:`default`,children:`Default`}),(0,i.jsx)(r,{variant:`secondary`,children:`Secondary`}),(0,i.jsx)(r,{variant:`outline`,children:`Outline`}),(0,i.jsx)(r,{variant:`ghost`,children:`Ghost`}),(0,i.jsx)(r,{variant:`destructive`,children:`Destructive`}),(0,i.jsx)(r,{variant:`link`,children:`Link`})]})},_={name:`All Sizes`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-wrap gap-3 items-end p-4`,children:[(0,i.jsx)(r,{size:`sm`,children:`Small (h-9)`}),(0,i.jsx)(r,{size:`default`,children:`Default (h-10)`}),(0,i.jsx)(r,{size:`lg`,children:`Large (h-11)`})]})},v={name:`Disabled — All Variants`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-wrap gap-3 items-center p-4`,children:[(0,i.jsx)(r,{variant:`default`,disabled:!0,children:`Default`}),(0,i.jsx)(r,{variant:`secondary`,disabled:!0,children:`Secondary`}),(0,i.jsx)(r,{variant:`outline`,disabled:!0,children:`Outline`}),(0,i.jsx)(r,{variant:`ghost`,disabled:!0,children:`Ghost`}),(0,i.jsx)(r,{variant:`destructive`,disabled:!0,children:`Destructive`})]})},y={name:`asChild — renders as <a>`,parameters:{controls:{disable:!0}},render:()=>(0,i.jsx)(r,{asChild:!0,children:(0,i.jsx)(`a`,{href:`#`,children:`Open link`})})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    const button = canvas.getByRole("button", {
      name: "Button"
    });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost"
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "destructive"
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: "sm"
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvas,
    args
  }) => {
    const button = canvas.getByRole("button", {
      name: "Button"
    });
    await expect(button).toBeDisabled();
    // userEvent.click refuses to interact with pointer-events:none elements,
    // so dispatch the event directly to confirm the native \`disabled\`
    // attribute itself blocks the handler.
    await fireEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "All Variants",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-3 items-center p-4">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "All Sizes",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-3 items-end p-4">
      <Button size="sm">Small (h-9)</Button>
      <Button size="default">Default (h-10)</Button>
      <Button size="lg">Large (h-11)</Button>
    </div>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Disabled — All Variants",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-3 items-center p-4">
      <Button variant="default" disabled>Default</Button>
      <Button variant="secondary" disabled>Secondary</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="ghost" disabled>Ghost</Button>
      <Button variant="destructive" disabled>Destructive</Button>
    </div>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "asChild — renders as <a>",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Button asChild>
      {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
      <a href="#">Open link</a>
    </Button>
}`,...y.parameters?.docs?.source}}},b=[`Default`,`Outline`,`Ghost`,`Destructive`,`Small`,`Large`,`Disabled`,`AllVariants`,`AllSizes`,`DisabledAllVariants`,`AsChildLink`]}))();export{_ as AllSizes,g as AllVariants,y as AsChildLink,l as Default,f as Destructive,h as Disabled,v as DisabledAllVariants,d as Ghost,m as Large,u as Outline,p as Small,b as __namedExportsOrder,c as default};