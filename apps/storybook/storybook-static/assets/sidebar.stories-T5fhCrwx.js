import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Sn as r,_n as i,bn as a,dn as o,fn as s,gn as c,hn as l,ln as u,mn as d,pn as f,un as p,vn as m,xn as h,yn as g}from"./dist-Bm2S4ahA.js";import{d as _,f as v,h as y,n as b,p as x,t as S,u as C,y as w}from"./lucide-react-DMIQHxpL.js";var T,E,D,O,k,A;e((()=>{n(),S(),T=t(),{expect:E}=__STORYBOOK_MODULE_TEST__,D=[{icon:y,label:`Dashboard`,href:`#`},{icon:b,label:`Users`,href:`#`},{icon:x,label:`API Keys`,href:`#`},{icon:C,label:`Security`,href:`#`},{icon:w,label:`Analytics`,href:`#`}],O={title:`Components/Sidebar`,tags:[`autodocs`],parameters:{controls:{disable:!0},layout:`fullscreen`}},k={render:()=>(0,T.jsxs)(a,{children:[(0,T.jsxs)(u,{children:[(0,T.jsx)(l,{className:`p-4`,children:(0,T.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,T.jsx)(C,{className:`size-5 text-primary`}),(0,T.jsx)(`span`,{className:`font-semibold text-sm`,children:`CerberAuth`})]})}),(0,T.jsxs)(p,{children:[(0,T.jsxs)(s,{children:[(0,T.jsx)(d,{children:`Main`}),(0,T.jsx)(f,{children:(0,T.jsx)(i,{children:D.map(e=>(0,T.jsx)(g,{children:(0,T.jsx)(m,{asChild:!0,children:(0,T.jsxs)(`a`,{href:e.href,children:[(0,T.jsx)(e.icon,{className:`size-4`}),e.label]})})},e.label))})})]}),(0,T.jsx)(h,{}),(0,T.jsxs)(s,{children:[(0,T.jsx)(d,{children:`Account`}),(0,T.jsx)(f,{children:(0,T.jsx)(i,{children:(0,T.jsx)(g,{children:(0,T.jsx)(m,{asChild:!0,children:(0,T.jsxs)(`a`,{href:`#`,children:[(0,T.jsx)(_,{className:`size-4`}),`Settings`]})})})})})]})]}),(0,T.jsx)(o,{className:`p-4`,children:(0,T.jsx)(i,{children:(0,T.jsx)(g,{children:(0,T.jsxs)(m,{children:[(0,T.jsx)(v,{className:`size-4`}),`Log out`]})})})})]}),(0,T.jsxs)(c,{children:[(0,T.jsxs)(`header`,{className:`flex h-14 items-center gap-2 border-b px-4`,children:[(0,T.jsx)(r,{}),(0,T.jsx)(`span`,{className:`text-sm font-medium`,children:`Dashboard`})]}),(0,T.jsx)(`div`,{className:`p-6`,children:(0,T.jsxs)(`p`,{className:`text-muted-foreground text-sm`,children:[`Main content area. Toggle the sidebar with the button above or press`,` `,(0,T.jsx)(`kbd`,{className:`rounded border px-1 font-mono text-xs`,children:`⌘B`}),`.`]})})]})]}),play:async({canvas:e,userEvent:t,canvasElement:n})=>{await E(e.getByRole(`link`,{name:/Dashboard/})).toBeInTheDocument();let r=n.querySelector(`[data-slot="sidebar"]`);await E(r).toHaveAttribute(`data-state`,`expanded`),await t.click(e.getByRole(`button`,{name:`Toggle Sidebar`})),await E(r).toHaveAttribute(`data-state`,`collapsed`),await t.click(e.getByRole(`button`,{name:`Toggle Sidebar`})),await E(r).toHaveAttribute(`data-state`,`expanded`)}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <Shield className="size-5 text-primary" />
            <span className="font-semibold text-sm">CerberAuth</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Main</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map(item => <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton asChild>
                      <a href={item.href}>
                        <item.icon className="size-4" />
                        {item.label}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Account</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="#">
                      <Settings className="size-4" />
                      Settings
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-4">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <LogOut className="size-4" />
                Log out
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Dashboard</span>
        </header>
        <div className="p-6">
          <p className="text-muted-foreground text-sm">
            Main content area. Toggle the sidebar with the button above or press{" "}
            <kbd className="rounded border px-1 font-mono text-xs">⌘B</kbd>.
          </p>
        </div>
      </SidebarInset>
    </SidebarProvider>,
  play: async ({
    canvas,
    userEvent,
    canvasElement
  }) => {
    await expect(canvas.getByRole("link", {
      name: /Dashboard/
    })).toBeInTheDocument();
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]');
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle Sidebar"
    }));
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle Sidebar"
    }));
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
  }
}`,...k.parameters?.docs?.source}}},A=[`Default`]}))();export{k as Default,A as __namedExportsOrder,O as default};