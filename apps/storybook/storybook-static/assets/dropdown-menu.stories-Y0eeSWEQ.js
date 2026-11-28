import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$ as n,$n as r,J as i,O as a,Q as o,X as s,Y as c,Z as l,et as u,nt as d,rt as f,tt as p}from"./dist-Bm2S4ahA.js";import{d as m,f as h,g,r as _,t as v}from"./lucide-react-DMIQHxpL.js";var y,b,x,S,C,w,T,E;e((()=>{r(),v(),y=t(),{expect:b,screen:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/DropdownMenu`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},C={render:()=>(0,y.jsxs)(i,{children:[(0,y.jsx)(f,{asChild:!0,children:(0,y.jsx)(a,{variant:`outline`,children:`Open menu`})}),(0,y.jsxs)(s,{className:`w-56`,children:[(0,y.jsx)(o,{children:`My account`}),(0,y.jsx)(p,{}),(0,y.jsxs)(l,{children:[(0,y.jsx)(_,{className:`size-4`}),`Profile`,(0,y.jsx)(d,{children:`⇧⌘P`})]}),(0,y.jsxs)(l,{children:[(0,y.jsx)(g,{className:`size-4`}),`Billing`,(0,y.jsx)(d,{children:`⌘B`})]}),(0,y.jsxs)(l,{children:[(0,y.jsx)(m,{className:`size-4`}),`Settings`,(0,y.jsx)(d,{children:`⌘S`})]}),(0,y.jsx)(p,{}),(0,y.jsxs)(l,{variant:`destructive`,children:[(0,y.jsx)(h,{className:`size-4`}),`Log out`,(0,y.jsx)(d,{children:`⇧⌘Q`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await b(x.queryByRole(`menu`)).not.toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:`Open menu`})),await b(await x.findByRole(`menu`)).toBeInTheDocument();let n=x.getByRole(`menuitem`,{name:/Profile/});await b(n).toBeInTheDocument(),await t.click(n),await b(x.queryByRole(`menu`)).not.toBeInTheDocument()}},w={name:`With checkboxes`,render:()=>(0,y.jsxs)(i,{children:[(0,y.jsx)(f,{asChild:!0,children:(0,y.jsx)(a,{variant:`outline`,children:`View options`})}),(0,y.jsxs)(s,{className:`w-56`,children:[(0,y.jsx)(o,{children:`Appearance`}),(0,y.jsx)(p,{}),(0,y.jsx)(c,{checked:!0,children:`Show toolbar`}),(0,y.jsx)(c,{children:`Show status bar`}),(0,y.jsx)(c,{checked:!0,children:`Show activity bar`})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`View options`}));let n=await x.findByRole(`menuitemcheckbox`,{name:`Show toolbar`}),r=x.getByRole(`menuitemcheckbox`,{name:`Show status bar`});await b(n).toHaveAttribute(`aria-checked`,`true`),await b(r).toHaveAttribute(`aria-checked`,`false`),await t.keyboard(`{Escape}`),await b(x.queryByRole(`menu`)).not.toBeInTheDocument()}},T={name:`With radio group`,render:()=>(0,y.jsxs)(i,{children:[(0,y.jsx)(f,{asChild:!0,children:(0,y.jsx)(a,{variant:`outline`,children:`Select position`})}),(0,y.jsxs)(s,{className:`w-56`,children:[(0,y.jsx)(o,{children:`Panel position`}),(0,y.jsx)(p,{}),(0,y.jsxs)(n,{value:`bottom`,children:[(0,y.jsx)(u,{value:`top`,children:`Top`}),(0,y.jsx)(u,{value:`bottom`,children:`Bottom`}),(0,y.jsx)(u,{value:`right`,children:`Right`})]})]})]})},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="size-4" />
          Profile
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCard className="size-4" />
          Billing
          <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="size-4" />
          Settings
          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOut className="size-4" />
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open menu"
    }));
    await expect(await screen.findByRole("menu")).toBeInTheDocument();
    const profileItem = screen.getByRole("menuitem", {
      name: /Profile/
    });
    await expect(profileItem).toBeInTheDocument();

    // Selecting an item closes the menu.
    await userEvent.click(profileItem);
    await expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "With checkboxes",
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">View options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>Show toolbar</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Show status bar</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked>Show activity bar</DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "View options"
    }));
    const toolbar = await screen.findByRole("menuitemcheckbox", {
      name: "Show toolbar"
    });
    const statusBar = screen.getByRole("menuitemcheckbox", {
      name: "Show status bar"
    });
    await expect(toolbar).toHaveAttribute("aria-checked", "true");
    await expect(statusBar).toHaveAttribute("aria-checked", "false");

    // Close the menu so the story doesn't end mid-interaction.
    await userEvent.keyboard("{Escape}");
    await expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "With radio group",
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Select position</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value="bottom">
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
}`,...T.parameters?.docs?.source}}},E=[`Default`,`WithCheckboxes`,`WithRadioGroup`]}))();export{C as Default,w as WithCheckboxes,T as WithRadioGroup,E as __namedExportsOrder,S as default};