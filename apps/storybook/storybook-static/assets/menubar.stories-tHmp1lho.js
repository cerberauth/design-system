import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,At as r,Ct as i,Dt as a,Et as o,Mt as s,Nt as c,Ot as l,Pt as u,St as d,Tt as f,jt as p,kt as m,wt as h,xt as g}from"./dist-Bm2S4ahA.js";var _,v,y,b,x,S;e((()=>{n(),_=t(),{expect:v,screen:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Menubar`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},x={render:()=>(0,_.jsxs)(g,{children:[(0,_.jsxs)(o,{children:[(0,_.jsx)(u,{children:`File`}),(0,_.jsxs)(i,{children:[(0,_.jsxs)(h,{children:[`New Tab `,(0,_.jsx)(r,{children:`⌘T`})]}),(0,_.jsxs)(h,{children:[`New Window `,(0,_.jsx)(r,{children:`⌘N`})]}),(0,_.jsx)(h,{disabled:!0,children:`New Incognito Window`}),(0,_.jsx)(m,{}),(0,_.jsxs)(p,{children:[(0,_.jsx)(c,{children:`Share`}),(0,_.jsxs)(s,{children:[(0,_.jsx)(h,{children:`Email link`}),(0,_.jsx)(h,{children:`Messages`})]})]}),(0,_.jsx)(m,{}),(0,_.jsxs)(h,{children:[`Print... `,(0,_.jsx)(r,{children:`⌘P`})]})]})]}),(0,_.jsxs)(o,{children:[(0,_.jsx)(u,{children:`Edit`}),(0,_.jsxs)(i,{children:[(0,_.jsxs)(h,{children:[`Undo `,(0,_.jsx)(r,{children:`⌘Z`})]}),(0,_.jsxs)(h,{children:[`Redo `,(0,_.jsx)(r,{children:`⇧⌘Z`})]}),(0,_.jsx)(m,{}),(0,_.jsxs)(h,{children:[`Cut `,(0,_.jsx)(r,{children:`⌘X`})]}),(0,_.jsxs)(h,{children:[`Copy `,(0,_.jsx)(r,{children:`⌘C`})]}),(0,_.jsxs)(h,{children:[`Paste `,(0,_.jsx)(r,{children:`⌘V`})]})]})]}),(0,_.jsxs)(o,{children:[(0,_.jsx)(u,{children:`View`}),(0,_.jsxs)(i,{children:[(0,_.jsx)(d,{checked:!0,children:`Always show bookmarks`}),(0,_.jsx)(d,{children:`Always show full URLs`}),(0,_.jsx)(m,{}),(0,_.jsx)(f,{children:`Appearance`}),(0,_.jsx)(m,{}),(0,_.jsxs)(a,{value:`system`,children:[(0,_.jsx)(l,{value:`auto`,children:`Auto`}),(0,_.jsx)(l,{value:`light`,children:`Light`}),(0,_.jsx)(l,{value:`system`,children:`System`})]})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`menuitem`,{name:`File`})),await v(await y.findByRole(`menuitem`,{name:/New Tab/})).toBeInTheDocument(),await v(y.getByRole(`menuitem`,{name:`New Incognito Window`})).toHaveAttribute(`aria-disabled`,`true`)}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New Tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            New Window <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>New Incognito Window</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Messages</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            Print... <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Cut <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Copy <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Paste <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked>Always show bookmarks</MenubarCheckboxItem>
          <MenubarCheckboxItem>Always show full URLs</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel>Appearance</MenubarLabel>
          <MenubarSeparator />
          <MenubarRadioGroup value="system">
            <MenubarRadioItem value="auto">Auto</MenubarRadioItem>
            <MenubarRadioItem value="light">Light</MenubarRadioItem>
            <MenubarRadioItem value="system">System</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("menuitem", {
      name: "File"
    }));
    const newTab = await screen.findByRole("menuitem", {
      name: /New Tab/
    });
    await expect(newTab).toBeInTheDocument();
    await expect(screen.getByRole("menuitem", {
      name: "New Incognito Window"
    })).toHaveAttribute("aria-disabled", "true");
  }
}`,...x.parameters?.docs?.source}}},S=[`Default`]}))();export{x as Default,S as __namedExportsOrder,b as default};