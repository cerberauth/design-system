import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,_ as r,v as i,y as a}from"./dist-Bm2S4ahA.js";var o,s,c,l,u,d,f;e((()=>{n(),o=t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/Avatar`,component:r,tags:[`autodocs`],parameters:{controls:{disable:!0}}},l={render:()=>(0,o.jsxs)(r,{children:[(0,o.jsx)(a,{src:`https://github.com/shadcn.png`,alt:`@shadcn`}),(0,o.jsx)(i,{children:`CN`})]}),play:async({canvasElement:e})=>{await s(e.querySelector(`[data-slot="avatar"]`)).toBeInTheDocument()}},u={render:()=>(0,o.jsxs)(r,{children:[(0,o.jsx)(a,{src:`/broken-image.jpg`,alt:`Broken`}),(0,o.jsx)(i,{children:`JD`})]})},d={render:()=>(0,o.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,o.jsx)(r,{className:`size-6`,children:(0,o.jsx)(i,{className:`text-xs`,children:`XS`})}),(0,o.jsx)(r,{children:(0,o.jsx)(i,{children:`MD`})}),(0,o.jsx)(r,{className:`size-12`,children:(0,o.jsx)(i,{children:`LG`})}),(0,o.jsx)(r,{className:`size-16`,children:(0,o.jsx)(i,{children:`XL`})})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>,
  play: async ({
    canvasElement
  }) => {
    // Fallback renders immediately and only hides once the remote image
    // finishes loading, so assert on the always-present avatar root instead
    // of depending on network access inside the test environment.
    const root = canvasElement.querySelector('[data-slot="avatar"]');
    await expect(root).toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar>
      <AvatarImage src="/broken-image.jpg" alt="Broken" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-4">
      <Avatar className="size-6">
        <AvatarFallback className="text-xs">XS</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar className="size-12">
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
      <Avatar className="size-16">
        <AvatarFallback>XL</AvatarFallback>
      </Avatar>
    </div>
}`,...d.parameters?.docs?.source}}},f=[`WithImage`,`WithFallback`,`Sizes`]}))();export{d as Sizes,u as WithFallback,l as WithImage,f as __namedExportsOrder,c as default};