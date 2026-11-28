import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,A as r,Fn as i,In as a,N as o,Nn as s,O as c,P as l,Pn as u,bt as d,j as f,k as p,vt as m}from"./dist-Bm2S4ahA.js";var h,g,_,v,y;e((()=>{n(),h=t(),{expect:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/Tabs`,component:s,tags:[`autodocs`],parameters:{controls:{disable:!0}}},v={render:()=>(0,h.jsxs)(s,{defaultValue:`account`,className:`w-96`,children:[(0,h.jsxs)(i,{children:[(0,h.jsx)(a,{value:`account`,children:`Account`}),(0,h.jsx)(a,{value:`password`,children:`Password`})]}),(0,h.jsx)(u,{value:`account`,children:(0,h.jsxs)(p,{children:[(0,h.jsxs)(o,{children:[(0,h.jsx)(l,{children:`Account`}),(0,h.jsx)(f,{children:`Make changes to your account here.`})]}),(0,h.jsxs)(r,{className:`space-y-4`,children:[(0,h.jsxs)(`div`,{className:`space-y-1`,children:[(0,h.jsx)(d,{htmlFor:`tab-name`,children:`Name`}),(0,h.jsx)(m,{id:`tab-name`,defaultValue:`John Doe`})]}),(0,h.jsxs)(`div`,{className:`space-y-1`,children:[(0,h.jsx)(d,{htmlFor:`tab-username`,children:`Username`}),(0,h.jsx)(m,{id:`tab-username`,defaultValue:`@johndoe`})]}),(0,h.jsx)(c,{children:`Save changes`})]})]})}),(0,h.jsx)(u,{value:`password`,children:(0,h.jsxs)(p,{children:[(0,h.jsxs)(o,{children:[(0,h.jsx)(l,{children:`Password`}),(0,h.jsx)(f,{children:`Change your password here.`})]}),(0,h.jsxs)(r,{className:`space-y-4`,children:[(0,h.jsxs)(`div`,{className:`space-y-1`,children:[(0,h.jsx)(d,{htmlFor:`current`,children:`Current password`}),(0,h.jsx)(m,{id:`current`,type:`password`})]}),(0,h.jsxs)(`div`,{className:`space-y-1`,children:[(0,h.jsx)(d,{htmlFor:`new`,children:`New password`}),(0,h.jsx)(m,{id:`new`,type:`password`})]}),(0,h.jsx)(c,{children:`Save password`})]})]})})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`tab`,{name:`Account`}),r=e.getByRole(`tab`,{name:`Password`});await g(n).toHaveAttribute(`aria-selected`,`true`),await g(e.getByText(`Save changes`)).toBeVisible(),await t.click(r),await g(r).toHaveAttribute(`aria-selected`,`true`),await g(n).toHaveAttribute(`aria-selected`,`false`),await g(e.getByText(`Save password`)).toBeVisible()}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="account" className="w-96">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>
              Make changes to your account here.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="tab-name">Name</Label>
              <Input id="tab-name" defaultValue="John Doe" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="tab-username">Username</Label>
              <Input id="tab-username" defaultValue="@johndoe" />
            </div>
            <Button>Save changes</Button>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="password">
        <Card>
          <CardHeader>
            <CardTitle>Password</CardTitle>
            <CardDescription>Change your password here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="current">Current password</Label>
              <Input id="current" type="password" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="new">New password</Label>
              <Input id="new" type="password" />
            </div>
            <Button>Save password</Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const accountTab = canvas.getByRole("tab", {
      name: "Account"
    });
    const passwordTab = canvas.getByRole("tab", {
      name: "Password"
    });
    await expect(accountTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("Save changes")).toBeVisible();
    await userEvent.click(passwordTab);
    await expect(passwordTab).toHaveAttribute("aria-selected", "true");
    await expect(accountTab).toHaveAttribute("aria-selected", "false");
    await expect(canvas.getByText("Save password")).toBeVisible();
  }
}`,...v.parameters?.docs?.source}}},y=[`Default`]}))();export{v as Default,y as __namedExportsOrder,_ as default};