import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,i as r,n as i,r as a,t as o}from"./dist-Bm2S4ahA.js";var s,c,l,u,d,f;e((()=>{n(),s=t(),{expect:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/Accordion`,component:o,tags:[`autodocs`],parameters:{controls:{disable:!0}}},u={render:()=>(0,s.jsxs)(o,{type:`single`,collapsible:!0,className:`w-80`,children:[(0,s.jsxs)(a,{value:`item-1`,children:[(0,s.jsx)(r,{children:`What is CerberAuth?`}),(0,s.jsx)(i,{children:`CerberAuth is an open-source authentication platform built for developers who need flexibility without compromise.`})]}),(0,s.jsxs)(a,{value:`item-2`,children:[(0,s.jsx)(r,{children:`Is it production-ready?`}),(0,s.jsx)(i,{children:`Yes. CerberAuth is battle-tested and used in production by teams of all sizes.`})]}),(0,s.jsxs)(a,{value:`item-3`,children:[(0,s.jsx)(r,{children:`How do I get started?`}),(0,s.jsx)(i,{children:`Install the SDK, configure your provider, and add authentication to your app in minutes.`})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`What is CerberAuth?`}),r=/CerberAuth is an open-source authentication platform/;await c(n).toHaveAttribute(`aria-expanded`,`false`),await c(e.queryByText(r)).not.toBeInTheDocument(),await t.click(n),await c(n).toHaveAttribute(`aria-expanded`,`true`),await c(e.getByText(r)).toBeVisible(),await t.click(n),await c(n).toHaveAttribute(`aria-expanded`,`false`),await c(e.queryByText(r)).not.toBeInTheDocument()}},d={name:`Multiple open`,render:()=>(0,s.jsxs)(o,{type:`multiple`,className:`w-80`,children:[(0,s.jsxs)(a,{value:`item-1`,children:[(0,s.jsx)(r,{children:`Section A`}),(0,s.jsx)(i,{children:`Content for section A.`})]}),(0,s.jsxs)(a,{value:`item-2`,children:[(0,s.jsx)(r,{children:`Section B`}),(0,s.jsx)(i,{children:`Content for section B.`})]})]})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible className="w-80">
      <AccordionItem value="item-1">
        <AccordionTrigger>What is CerberAuth?</AccordionTrigger>
        <AccordionContent>
          CerberAuth is an open-source authentication platform built for
          developers who need flexibility without compromise.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it production-ready?</AccordionTrigger>
        <AccordionContent>
          Yes. CerberAuth is battle-tested and used in production by teams of
          all sizes.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>How do I get started?</AccordionTrigger>
        <AccordionContent>
          Install the SDK, configure your provider, and add authentication to
          your app in minutes.
        </AccordionContent>
      </AccordionItem>
    </Accordion>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const trigger = canvas.getByRole("button", {
      name: "What is CerberAuth?"
    });
    const contentMatch = /CerberAuth is an open-source authentication platform/;
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    // Radix unmounts AccordionContent's children while closed.
    await expect(canvas.queryByText(contentMatch)).not.toBeInTheDocument();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText(contentMatch)).toBeVisible();

    // type="single collapsible": clicking the open trigger again closes it.
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText(contentMatch)).not.toBeInTheDocument();
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Multiple open",
  render: () => <Accordion type="multiple" className="w-80">
      <AccordionItem value="item-1">
        <AccordionTrigger>Section A</AccordionTrigger>
        <AccordionContent>Content for section A.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Section B</AccordionTrigger>
        <AccordionContent>Content for section B.</AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...d.parameters?.docs?.source}}},f=[`Default`,`Multiple`]}))();export{u as Default,d as Multiple,f as __namedExportsOrder,l as default};