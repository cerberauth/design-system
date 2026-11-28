import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,O as r,Qn as i,Xn as a,Yn as o,Zn as s}from"./dist-Bm2S4ahA.js";var c,l,u,d,f,p,m;e((()=>{n(),c=t(),{expect:l,screen:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/Tooltip`,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(s,{children:(0,c.jsx)(e,{})})],parameters:{controls:{disable:!0}}},f={render:()=>(0,c.jsxs)(o,{children:[(0,c.jsx)(i,{asChild:!0,children:(0,c.jsx)(r,{variant:`outline`,children:`Hover me`})}),(0,c.jsx)(a,{children:(0,c.jsx)(`p`,{children:`Add to library`})})]}),play:async({canvas:e,userEvent:t})=>{await l(u.queryByRole(`tooltip`)).not.toBeInTheDocument(),await t.hover(e.getByRole(`button`,{name:`Hover me`})),await l(await u.findByRole(`tooltip`)).toHaveTextContent(`Add to library`),await t.unhover(e.getByRole(`button`,{name:`Hover me`})),await l(u.queryByRole(`tooltip`)).not.toBeInTheDocument()}},p={render:()=>(0,c.jsx)(`div`,{className:`flex gap-4`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,c.jsxs)(o,{children:[(0,c.jsx)(i,{asChild:!0,children:(0,c.jsx)(r,{variant:`outline`,className:`capitalize`,children:e})}),(0,c.jsx)(a,{side:e,children:(0,c.jsxs)(`p`,{children:[`Tooltip on `,e]})})]},e))})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    await userEvent.hover(canvas.getByRole("button", {
      name: "Hover me"
    }));
    await expect(await screen.findByRole("tooltip")).toHaveTextContent("Add to library");
    await userEvent.unhover(canvas.getByRole("button", {
      name: "Hover me"
    }));
    await expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-4">
      {(["top", "right", "bottom", "left"] as const).map(side => <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline" className="capitalize">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>
            <p>Tooltip on {side}</p>
          </TooltipContent>
        </Tooltip>)}
    </div>
}`,...p.parameters?.docs?.source}}},m=[`Default`,`Positions`]}))();export{f as Default,p as Positions,m as __namedExportsOrder,d as default};