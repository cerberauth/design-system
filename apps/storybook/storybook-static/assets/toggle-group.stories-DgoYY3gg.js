import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Jn as r,qn as i}from"./dist-Bm2S4ahA.js";import{a,b as o,c as s,i as c,m as l,o as u,s as d,t as f}from"./lucide-react-DMIQHxpL.js";var p,m,h,g,_,v,y;e((()=>{n(),f(),p=t(),{expect:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/ToggleGroup`,component:i,tags:[`autodocs`],parameters:{controls:{disable:!0}}},g={render:()=>(0,p.jsxs)(i,{type:`multiple`,children:[(0,p.jsx)(r,{value:`bold`,"aria-label":`Bold`,children:(0,p.jsx)(o,{className:`size-4`})}),(0,p.jsx)(r,{value:`italic`,"aria-label":`Italic`,children:(0,p.jsx)(l,{className:`size-4`})}),(0,p.jsx)(r,{value:`underline`,"aria-label":`Underline`,children:(0,p.jsx)(c,{className:`size-4`})})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Bold`}),r=e.getByRole(`button`,{name:`Italic`});await m(n).toHaveAttribute(`aria-pressed`,`false`),await t.click(n),await t.click(r),await m(n).toHaveAttribute(`aria-pressed`,`true`),await m(r).toHaveAttribute(`aria-pressed`,`true`),await t.click(n),await m(n).toHaveAttribute(`aria-pressed`,`false`),await m(r).toHaveAttribute(`aria-pressed`,`true`)}},_={name:`Single select (alignment)`,render:()=>(0,p.jsxs)(i,{type:`single`,defaultValue:`left`,children:[(0,p.jsx)(r,{value:`left`,"aria-label":`Align left`,children:(0,p.jsx)(a,{className:`size-4`})}),(0,p.jsx)(r,{value:`center`,"aria-label":`Align center`,children:(0,p.jsx)(s,{className:`size-4`})}),(0,p.jsx)(r,{value:`right`,"aria-label":`Align right`,children:(0,p.jsx)(d,{className:`size-4`})}),(0,p.jsx)(r,{value:`justify`,"aria-label":`Justify`,children:(0,p.jsx)(u,{className:`size-4`})})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`radio`,{name:`Align left`}),r=e.getByRole(`radio`,{name:`Align center`});await m(n).toHaveAttribute(`aria-checked`,`true`),await t.click(r),await m(r).toHaveAttribute(`aria-checked`,`true`),await m(n).toHaveAttribute(`aria-checked`,`false`)}},v={render:()=>(0,p.jsxs)(i,{type:`multiple`,variant:`outline`,children:[(0,p.jsx)(r,{value:`bold`,"aria-label":`Bold`,children:(0,p.jsx)(o,{className:`size-4`})}),(0,p.jsx)(r,{value:`italic`,"aria-label":`Italic`,children:(0,p.jsx)(l,{className:`size-4`})}),(0,p.jsx)(r,{value:`underline`,"aria-label":`Underline`,children:(0,p.jsx)(c,{className:`size-4`})})]})},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <ToggleGroup type="multiple">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const bold = canvas.getByRole("button", {
      name: "Bold"
    });
    const italic = canvas.getByRole("button", {
      name: "Italic"
    });
    await expect(bold).toHaveAttribute("aria-pressed", "false");

    // "multiple" mode: items toggle independently.
    await userEvent.click(bold);
    await userEvent.click(italic);
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await expect(italic).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "false");
    await expect(italic).toHaveAttribute("aria-pressed", "true");
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Single select (alignment)",
  render: () => <ToggleGroup type="single" defaultValue="left">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="justify" aria-label="Justify">
        <AlignJustify className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const left = canvas.getByRole("radio", {
      name: "Align left"
    });
    const center = canvas.getByRole("radio", {
      name: "Align center"
    });
    await expect(left).toHaveAttribute("aria-checked", "true");

    // "single" mode: selecting a new option deselects the previous one.
    await userEvent.click(center);
    await expect(center).toHaveAttribute("aria-checked", "true");
    await expect(left).toHaveAttribute("aria-checked", "false");
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <ToggleGroup type="multiple" variant="outline">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
}`,...v.parameters?.docs?.source}}},y=[`Default`,`SingleSelect`,`Outline`]}))();export{g as Default,v as Outline,_ as SingleSelect,y as __namedExportsOrder,h as default};