import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,O as r,an as i,bt as a,cn as o,in as s,nn as c,on as l,rn as u,sn as d,tn as f,vt as p}from"./dist-Bm2S4ahA.js";var m,h,g,_,v,y,b,x;e((()=>{n(),m=t(),{expect:h,screen:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/Sheet`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},y={render:()=>(0,m.jsxs)(f,{children:[(0,m.jsx)(o,{asChild:!0,children:(0,m.jsx)(r,{variant:`outline`,children:`Open sheet`})}),(0,m.jsxs)(u,{children:[(0,m.jsxs)(l,{children:[(0,m.jsx)(d,{children:`Edit profile`}),(0,m.jsx)(s,{children:`Make changes to your profile here. Click save when you're done.`})]}),(0,m.jsxs)(`div`,{className:`grid gap-4 py-4`,children:[(0,m.jsxs)(`div`,{className:`grid grid-cols-4 items-center gap-4`,children:[(0,m.jsx)(a,{htmlFor:`sheet-name`,className:`text-right`,children:`Name`}),(0,m.jsx)(p,{id:`sheet-name`,defaultValue:`John Doe`,className:`col-span-3`})]}),(0,m.jsxs)(`div`,{className:`grid grid-cols-4 items-center gap-4`,children:[(0,m.jsx)(a,{htmlFor:`sheet-email`,className:`text-right`,children:`Email`}),(0,m.jsx)(p,{id:`sheet-email`,defaultValue:`john@example.com`,className:`col-span-3`})]})]}),(0,m.jsx)(i,{children:(0,m.jsx)(c,{asChild:!0,children:(0,m.jsx)(r,{type:`submit`,children:`Save changes`})})})]})]}),play:async({canvas:e,userEvent:t})=>{await h(g.queryByRole(`dialog`)).not.toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:`Open sheet`}));let n=await g.findByRole(`dialog`);await h(_(n).getByText(`Edit profile`)).toBeInTheDocument(),await t.click(_(n).getByRole(`button`,{name:`Save changes`})),await h(g.queryByRole(`dialog`)).not.toBeInTheDocument()}},b={name:`All sides`,render:()=>(0,m.jsx)(`div`,{className:`flex gap-2 flex-wrap`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,m.jsxs)(f,{children:[(0,m.jsx)(o,{asChild:!0,children:(0,m.jsx)(r,{variant:`outline`,className:`capitalize`,children:e})}),(0,m.jsx)(u,{side:e,children:(0,m.jsxs)(l,{children:[(0,m.jsxs)(d,{children:[`Sheet — `,e]}),(0,m.jsxs)(s,{children:[`This sheet slides in from the `,e,`.`]})]})})]},e))})},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="sheet-name" className="text-right">Name</Label>
            <Input id="sheet-name" defaultValue="John Doe" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="sheet-email" className="text-right">Email</Label>
            <Input id="sheet-email" defaultValue="john@example.com" className="col-span-3" />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button type="submit">Save changes</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open sheet"
    }));
    const sheet = await screen.findByRole("dialog");
    await expect(within(sheet).getByText("Edit profile")).toBeInTheDocument();
    await userEvent.click(within(sheet).getByRole("button", {
      name: "Save changes"
    }));
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "All sides",
  render: () => <div className="flex gap-2 flex-wrap">
      {(["top", "right", "bottom", "left"] as const).map(side => <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline" className="capitalize">{side}</Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Sheet — {side}</SheetTitle>
              <SheetDescription>
                This sheet slides in from the {side}.
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>)}
    </div>
}`,...b.parameters?.docs?.source}}},x=[`Default`,`Sides`]}))();export{y as Default,b as Sides,x as __namedExportsOrder,v as default};