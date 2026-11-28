import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,$t as r,Jt as i,Kt as a,Qt as o,Xt as s,Yt as c,Zt as l,bt as u,qt as d}from"./dist-Bm2S4ahA.js";var f,p,m,h,g,_,v,y,b;e((()=>{n(),f=t(),{expect:p,screen:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/Select`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},g={render:()=>(0,f.jsxs)(a,{children:[(0,f.jsx)(o,{className:`w-48`,"aria-label":`Select a fruit`,children:(0,f.jsx)(r,{placeholder:`Select a fruit`})}),(0,f.jsxs)(d,{children:[(0,f.jsx)(c,{value:`apple`,children:`Apple`}),(0,f.jsx)(c,{value:`banana`,children:`Banana`}),(0,f.jsx)(c,{value:`blueberry`,children:`Blueberry`}),(0,f.jsx)(c,{value:`grapes`,children:`Grapes`}),(0,f.jsx)(c,{value:`pineapple`,children:`Pineapple`})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Select a fruit`});await t.click(n);let r=await m.findByRole(`option`,{name:`Banana`});await t.click(r),await p(e.getByText(`Banana`)).toBeInTheDocument(),await p(m.queryByRole(`listbox`)).not.toBeInTheDocument()}},_={name:`With groups`,render:()=>(0,f.jsxs)(a,{children:[(0,f.jsx)(o,{className:`w-56`,"aria-label":`Select a timezone`,children:(0,f.jsx)(r,{placeholder:`Select a timezone`})}),(0,f.jsxs)(d,{children:[(0,f.jsxs)(i,{children:[(0,f.jsx)(s,{children:`North America`}),(0,f.jsx)(c,{value:`est`,children:`Eastern Standard Time (EST)`}),(0,f.jsx)(c,{value:`cst`,children:`Central Standard Time (CST)`}),(0,f.jsx)(c,{value:`pst`,children:`Pacific Standard Time (PST)`})]}),(0,f.jsx)(l,{}),(0,f.jsxs)(i,{children:[(0,f.jsx)(s,{children:`Europe`}),(0,f.jsx)(c,{value:`gmt`,children:`Greenwich Mean Time (GMT)`}),(0,f.jsx)(c,{value:`cet`,children:`Central European Time (CET)`})]})]})]})},v={name:`With label`,render:()=>(0,f.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,f.jsx)(u,{htmlFor:`framework`,children:`Framework`}),(0,f.jsxs)(a,{children:[(0,f.jsx)(o,{id:`framework`,className:`w-48`,children:(0,f.jsx)(r,{placeholder:`Select framework`})}),(0,f.jsxs)(d,{children:[(0,f.jsx)(c,{value:`next`,children:`Next.js`}),(0,f.jsx)(c,{value:`remix`,children:`Remix`}),(0,f.jsx)(c,{value:`astro`,children:`Astro`}),(0,f.jsx)(c,{value:`vite`,children:`Vite`})]})]})]})},y={render:()=>(0,f.jsxs)(a,{disabled:!0,children:[(0,f.jsx)(o,{className:`w-48`,"aria-label":`Disabled select`,children:(0,f.jsx)(r,{placeholder:`Disabled`})}),(0,f.jsx)(d,{children:(0,f.jsx)(c,{value:`a`,children:`Option A`})})]})},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Select>
      <SelectTrigger className="w-48" aria-label="Select a fruit">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
        <SelectItem value="pineapple">Pineapple</SelectItem>
      </SelectContent>
    </Select>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const trigger = canvas.getByRole("combobox", {
      name: "Select a fruit"
    });
    await userEvent.click(trigger);
    const option = await screen.findByRole("option", {
      name: "Banana"
    });
    await userEvent.click(option);

    // The trigger's visible value updates and the listbox closes.
    await expect(canvas.getByText("Banana")).toBeInTheDocument();
    await expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "With groups",
  render: () => <Select>
      <SelectTrigger className="w-56" aria-label="Select a timezone">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
          <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
          <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
          <SelectItem value="cet">Central European Time (CET)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "With label",
  render: () => <div className="flex flex-col gap-2">
      <Label htmlFor="framework">Framework</Label>
      <Select>
        <SelectTrigger id="framework" className="w-48">
          <SelectValue placeholder="Select framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="next">Next.js</SelectItem>
          <SelectItem value="remix">Remix</SelectItem>
          <SelectItem value="astro">Astro</SelectItem>
          <SelectItem value="vite">Vite</SelectItem>
        </SelectContent>
      </Select>
    </div>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <Select disabled>
      <SelectTrigger className="w-48" aria-label="Disabled select">
        <SelectValue placeholder="Disabled" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
}`,...y.parameters?.docs?.source}}},b=[`Default`,`WithGroups`,`WithLabel`,`Disabled`]}))();export{g as Default,y as Disabled,_ as WithGroups,v as WithLabel,b as __namedExportsOrder,h as default};