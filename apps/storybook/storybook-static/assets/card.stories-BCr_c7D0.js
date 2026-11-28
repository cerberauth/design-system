import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,A as r,M as i,N as a,O as o,P as s,b as c,j as l,k as u}from"./dist-Bm2S4ahA.js";var d,f,p,m,h,g,_,v;e((()=>{n(),d=t(),{expect:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/Card`,component:u,tags:[`autodocs`],argTypes:{className:{control:`text`,description:`Additional CSS classes`}},parameters:{layout:`centered`}},m={render:e=>(0,d.jsxs)(u,{...e,className:`w-80`,children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(s,{children:`Card Title`}),(0,d.jsx)(l,{children:`A short description of what this card is about.`})]}),(0,d.jsx)(r,{children:(0,d.jsx)(`p`,{className:`text-sm text-fg`,children:`Card content goes here. You can put any content inside a card.`})}),(0,d.jsxs)(i,{className:`gap-2`,children:[(0,d.jsx)(o,{size:`sm`,children:`Action`}),(0,d.jsx)(o,{variant:`outline`,size:`sm`,children:`Cancel`})]})]}),play:async({canvas:e})=>{await f(e.getByText(`Card Title`)).toBeInTheDocument(),await f(e.getByRole(`button`,{name:`Action`})).toBeInTheDocument(),await f(e.getByRole(`button`,{name:`Cancel`})).toBeInTheDocument()}},h={name:`Content Only`,render:()=>(0,d.jsx)(u,{className:`w-80`,children:(0,d.jsx)(r,{className:`pt-6`,children:(0,d.jsx)(`p`,{className:`text-sm text-fg`,children:`A card with content only — no header or footer.`})})})},g={name:`With Badge`,render:()=>(0,d.jsxs)(u,{className:`w-80`,children:[(0,d.jsxs)(a,{children:[(0,d.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,d.jsx)(s,{children:`API Key`}),(0,d.jsx)(c,{variant:`secondary`,children:`Active`})]}),(0,d.jsx)(l,{children:`Used to authenticate requests to the CerberAuth API.`})]}),(0,d.jsx)(r,{children:(0,d.jsx)(`code`,{className:`block text-xs font-mono bg-muted text-muted-fg px-3 py-2 rounded-md break-all`,children:`ca_live_••••••••••••••••3f9a`})}),(0,d.jsxs)(i,{className:`gap-2`,children:[(0,d.jsx)(o,{size:`sm`,variant:`outline`,children:`Reveal`}),(0,d.jsx)(o,{size:`sm`,variant:`destructive`,children:`Revoke`})]})]})},_={name:`Multiple Cards — Grid`,parameters:{layout:`padded`},render:()=>(0,d.jsx)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-4 p-4`,children:[{title:`Total Users`,value:`12,483`,badge:`↑ 12%`,badgeVariant:`default`},{title:`Active Sessions`,value:`2,891`,badge:`↑ 4%`,badgeVariant:`secondary`},{title:`Failed Logins`,value:`47`,badge:`↓ 8%`,badgeVariant:`destructive`}].map(({title:e,value:t,badge:n,badgeVariant:i})=>(0,d.jsxs)(u,{children:[(0,d.jsx)(a,{className:`pb-2`,children:(0,d.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,d.jsx)(l,{children:e}),(0,d.jsx)(c,{variant:i,children:n})]})}),(0,d.jsx)(r,{children:(0,d.jsx)(`p`,{className:`text-2xl font-bold text-fg`,children:t})})]},e))})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>
          A short description of what this card is about.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-fg">
          Card content goes here. You can put any content inside a card.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Action</Button>
        <Button variant="outline" size="sm">Cancel</Button>
      </CardFooter>
    </Card>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText("Card Title")).toBeInTheDocument();
    await expect(canvas.getByRole("button", {
      name: "Action"
    })).toBeInTheDocument();
    await expect(canvas.getByRole("button", {
      name: "Cancel"
    })).toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Content Only",
  render: () => <Card className="w-80">
      <CardContent className="pt-6">
        <p className="text-sm text-fg">A card with content only — no header or footer.</p>
      </CardContent>
    </Card>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "With Badge",
  render: () => <Card className="w-80">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>API Key</CardTitle>
          <Badge variant="secondary">Active</Badge>
        </div>
        <CardDescription>
          Used to authenticate requests to the CerberAuth API.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <code className="block text-xs font-mono bg-muted text-muted-fg px-3 py-2 rounded-md break-all">
          ca_live_••••••••••••••••3f9a
        </code>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm" variant="outline">Reveal</Button>
        <Button size="sm" variant="destructive">Revoke</Button>
      </CardFooter>
    </Card>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Multiple Cards — Grid",
  parameters: {
    layout: "padded"
  },
  render: () => <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
      {[{
      title: "Total Users",
      value: "12,483",
      badge: "↑ 12%",
      badgeVariant: "default" as const
    }, {
      title: "Active Sessions",
      value: "2,891",
      badge: "↑ 4%",
      badgeVariant: "secondary" as const
    }, {
      title: "Failed Logins",
      value: "47",
      badge: "↓ 8%",
      badgeVariant: "destructive" as const
    }].map(({
      title,
      value,
      badge,
      badgeVariant
    }) => <Card key={title}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>{title}</CardDescription>
              <Badge variant={badgeVariant}>{badge}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-fg">{value}</p>
          </CardContent>
        </Card>)}
    </div>
}`,..._.parameters?.docs?.source}}},v=[`Default`,`ContentOnly`,`WithBadge`,`MultipleCards`]}))();export{h as ContentOnly,m as Default,_ as MultipleCards,g as WithBadge,v as __namedExportsOrder,p as default};