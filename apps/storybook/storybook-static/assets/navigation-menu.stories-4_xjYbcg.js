import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Bt as r,Ft as i,It as a,Lt as o,Rt as s,zt as c}from"./dist-Bm2S4ahA.js";var l,u,d,f,p;e((()=>{n(),l=t(),{expect:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/NavigationMenu`,tags:[`autodocs`],parameters:{controls:{disable:!0},layout:`padded`}},f={render:()=>(0,l.jsx)(i,{children:(0,l.jsxs)(c,{children:[(0,l.jsxs)(o,{children:[(0,l.jsx)(r,{children:`Getting started`}),(0,l.jsx)(a,{children:(0,l.jsxs)(`ul`,{className:`grid gap-3 p-4 w-80`,children:[(0,l.jsx)(`li`,{children:(0,l.jsxs)(s,{href:`#`,className:`block p-3 rounded-md hover:bg-accent`,children:[(0,l.jsx)(`div`,{className:`font-medium mb-1`,children:`Introduction`}),(0,l.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`Re-usable components built with Radix UI and Tailwind CSS.`})]})}),(0,l.jsx)(`li`,{children:(0,l.jsxs)(s,{href:`#`,className:`block p-3 rounded-md hover:bg-accent`,children:[(0,l.jsx)(`div`,{className:`font-medium mb-1`,children:`Installation`}),(0,l.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`How to install dependencies and structure your app.`})]})}),(0,l.jsx)(`li`,{children:(0,l.jsxs)(s,{href:`#`,className:`block p-3 rounded-md hover:bg-accent`,children:[(0,l.jsx)(`div`,{className:`font-medium mb-1`,children:`Typography`}),(0,l.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`Styles for headings, paragraphs, lists.`})]})})]})})]}),(0,l.jsxs)(o,{children:[(0,l.jsx)(r,{children:`Components`}),(0,l.jsx)(a,{children:(0,l.jsx)(`ul`,{className:`grid grid-cols-2 gap-3 p-4 w-96`,children:[`Alert`,`Badge`,`Button`,`Card`,`Input`,`Select`].map(e=>(0,l.jsx)(`li`,{children:(0,l.jsx)(s,{href:`#`,className:`block p-3 rounded-md hover:bg-accent text-sm font-medium`,children:e})},e))})})]}),(0,l.jsx)(o,{children:(0,l.jsx)(s,{href:`#`,className:`text-sm font-medium px-4 py-2 inline-block`,children:`Docs`})})]})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Getting started`});await u(n).toHaveAttribute(`aria-expanded`,`false`),await u(e.queryByText(`Introduction`)).not.toBeInTheDocument(),await t.click(n),await u(n).toHaveAttribute(`aria-expanded`,`true`),await u(await e.findByText(`Introduction`)).toBeVisible(),await t.click(n),await u(n).toHaveAttribute(`aria-expanded`,`false`)}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 w-80">
              <li>
                <NavigationMenuLink href="#" className="block p-3 rounded-md hover:bg-accent">
                  <div className="font-medium mb-1">Introduction</div>
                  <p className="text-sm text-muted-foreground">
                    Re-usable components built with Radix UI and Tailwind CSS.
                  </p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="block p-3 rounded-md hover:bg-accent">
                  <div className="font-medium mb-1">Installation</div>
                  <p className="text-sm text-muted-foreground">
                    How to install dependencies and structure your app.
                  </p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="block p-3 rounded-md hover:bg-accent">
                  <div className="font-medium mb-1">Typography</div>
                  <p className="text-sm text-muted-foreground">
                    Styles for headings, paragraphs, lists.
                  </p>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid grid-cols-2 gap-3 p-4 w-96">
              {["Alert", "Badge", "Button", "Card", "Input", "Select"].map(c => <li key={c}>
                  <NavigationMenuLink href="#" className="block p-3 rounded-md hover:bg-accent text-sm font-medium">
                    {c}
                  </NavigationMenuLink>
                </li>)}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className="text-sm font-medium px-4 py-2 inline-block">
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const trigger = canvas.getByRole("button", {
      name: "Getting started"
    });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText("Introduction")).not.toBeInTheDocument();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(await canvas.findByText("Introduction")).toBeVisible();

    // Close the panel so the story doesn't end mid-interaction. (Escape
    // triggers Radix's dismiss-and-return-focus path, which leaves a stray
    // focus-guard element behind — clicking the trigger again is the
    // regular toggle path and closes cleanly.)
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
}`,...f.parameters?.docs?.source}}},p=[`Default`]}))();export{f as Default,p as __namedExportsOrder,d as default};