import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,O as r,c as i,d as a,f as o,h as s,l as c,m as l,p as u,s as d,u as f}from"./dist-Bm2S4ahA.js";var p,m,h,g,_,v,y;e((()=>{n(),p=t(),{expect:m,screen:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/AlertDialog`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},v={render:()=>(0,p.jsxs)(d,{children:[(0,p.jsx)(s,{asChild:!0,children:(0,p.jsx)(r,{variant:`destructive`,children:`Delete account`})}),(0,p.jsxs)(f,{children:[(0,p.jsxs)(u,{children:[(0,p.jsx)(l,{children:`Are you absolutely sure?`}),(0,p.jsx)(a,{children:`This action cannot be undone. This will permanently delete your account and remove your data from our servers.`})]}),(0,p.jsxs)(o,{children:[(0,p.jsx)(c,{children:`Cancel`}),(0,p.jsx)(i,{children:`Continue`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await m(h.queryByRole(`alertdialog`)).not.toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:`Delete account`}));let n=await h.findByRole(`alertdialog`);await m(g(n).getByText(`Are you absolutely sure?`)).toBeInTheDocument(),await t.click(g(n).getByRole(`button`,{name:`Cancel`})),await m(h.queryByRole(`alertdialog`)).not.toBeInTheDocument()}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete account</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "Delete account"
    }));
    const dialog = await screen.findByRole("alertdialog");
    await expect(within(dialog).getByText("Are you absolutely sure?")).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", {
      name: "Cancel"
    }));
    await expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  }
}`,...v.parameters?.docs?.source}}},y=[`Default`]}))();export{v as Default,y as __namedExportsOrder,_ as default};