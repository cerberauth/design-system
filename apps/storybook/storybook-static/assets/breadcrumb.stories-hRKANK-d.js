import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,C as r,D as i,E as a,S as o,T as s,w as c,x as l}from"./dist-Bm2S4ahA.js";var u,d,f,p,m,h;e((()=>{n(),u=t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/Breadcrumb`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p={render:()=>(0,u.jsx)(l,{children:(0,u.jsxs)(s,{children:[(0,u.jsx)(r,{children:(0,u.jsx)(c,{href:`#`,children:`Home`})}),(0,u.jsx)(i,{}),(0,u.jsx)(r,{children:(0,u.jsx)(c,{href:`#`,children:`Settings`})}),(0,u.jsx)(i,{}),(0,u.jsx)(r,{children:(0,u.jsx)(a,{children:`Profile`})})]})}),play:async({canvas:e})=>{await d(e.getByRole(`link`,{name:`Home`})).toBeInTheDocument(),await d(e.getByText(`Profile`)).toHaveAttribute(`aria-current`,`page`)}},m={name:`With ellipsis`,render:()=>(0,u.jsx)(l,{children:(0,u.jsxs)(s,{children:[(0,u.jsx)(r,{children:(0,u.jsx)(c,{href:`#`,children:`Home`})}),(0,u.jsx)(i,{}),(0,u.jsx)(r,{children:(0,u.jsx)(o,{})}),(0,u.jsx)(i,{}),(0,u.jsx)(r,{children:(0,u.jsx)(c,{href:`#`,children:`Components`})}),(0,u.jsx)(i,{}),(0,u.jsx)(r,{children:(0,u.jsx)(a,{children:`Breadcrumb`})})]})})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Settings</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Profile</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole("link", {
      name: "Home"
    })).toBeInTheDocument();
    const current = canvas.getByText("Profile");
    await expect(current).toHaveAttribute("aria-current", "page");
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "With ellipsis",
  render: () => <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
}`,...m.parameters?.docs?.source}}},h=[`Default`,`WithEllipsis`]}))();export{p as Default,m as WithEllipsis,h as __namedExportsOrder,f as default};