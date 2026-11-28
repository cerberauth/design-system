import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,B as r,G as i,H as a,K as o,O as s,U as c,V as l,W as u,bt as d,q as f,vt as p}from"./dist-Bm2S4ahA.js";var m,h,g,_,v,y,b;e((()=>{n(),m=t(),{expect:h,screen:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/Dialog`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},y={render:()=>(0,m.jsxs)(r,{children:[(0,m.jsx)(f,{asChild:!0,children:(0,m.jsx)(s,{children:`Open dialog`})}),(0,m.jsxs)(a,{children:[(0,m.jsxs)(i,{children:[(0,m.jsx)(o,{children:`Edit profile`}),(0,m.jsx)(c,{children:`Make changes to your profile here. Click save when you're done.`})]}),(0,m.jsxs)(`div`,{className:`grid gap-4 py-4`,children:[(0,m.jsxs)(`div`,{className:`grid grid-cols-4 items-center gap-4`,children:[(0,m.jsx)(d,{htmlFor:`name`,className:`text-right`,children:`Name`}),(0,m.jsx)(p,{id:`name`,defaultValue:`John Doe`,className:`col-span-3`})]}),(0,m.jsxs)(`div`,{className:`grid grid-cols-4 items-center gap-4`,children:[(0,m.jsx)(d,{htmlFor:`username`,className:`text-right`,children:`Username`}),(0,m.jsx)(p,{id:`username`,defaultValue:`@johndoe`,className:`col-span-3`})]})]}),(0,m.jsxs)(u,{children:[(0,m.jsx)(l,{asChild:!0,children:(0,m.jsx)(s,{variant:`outline`,children:`Cancel`})}),(0,m.jsx)(s,{type:`submit`,children:`Save changes`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await h(g.queryByRole(`dialog`)).not.toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:`Open dialog`}));let n=await g.findByRole(`dialog`);await h(_(n).getByText(`Edit profile`)).toBeInTheDocument(),await t.click(_(n).getByRole(`button`,{name:`Cancel`})),await h(g.queryByRole(`dialog`)).not.toBeInTheDocument()}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Name</Label>
            <Input id="name" defaultValue="John Doe" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="username" className="text-right">Username</Label>
            <Input id="username" defaultValue="@johndoe" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>,
  play: async ({
    canvas,
    userEvent
  }) => {
    // DialogContent renders in a Radix Portal (outside canvasElement), so
    // once opened it must be queried via the document-wide \`screen\`.
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open dialog"
    }));
    const dialog = await screen.findByRole("dialog");
    await expect(within(dialog).getByText("Edit profile")).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", {
      name: "Cancel"
    }));
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  }
}`,...y.parameters?.docs?.source}}},b=[`Default`]}))();export{y as Default,b as __namedExportsOrder,v as default};