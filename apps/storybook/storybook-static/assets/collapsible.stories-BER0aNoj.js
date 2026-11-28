import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,I as r,L as i,O as a,R as o}from"./dist-Bm2S4ahA.js";import{t as s,v as c}from"./lucide-react-DMIQHxpL.js";var l,u,d,f,p;e((()=>{n(),s(),l=t(),{expect:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/Collapsible`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f={render:()=>(0,l.jsxs)(r,{className:`w-72`,children:[(0,l.jsxs)(`div`,{className:`flex items-center justify-between gap-4`,children:[(0,l.jsx)(`h4`,{className:`text-sm font-medium`,children:`Starred repositories`}),(0,l.jsx)(o,{asChild:!0,children:(0,l.jsxs)(a,{variant:`ghost`,size:`icon-sm`,children:[(0,l.jsx)(c,{className:`size-4`}),(0,l.jsx)(`span`,{className:`sr-only`,children:`Toggle`})]})})]}),(0,l.jsx)(`div`,{className:`rounded-md border px-4 py-2 text-sm mt-2`,children:`@radix-ui/react-collapsible`}),(0,l.jsxs)(i,{className:`space-y-2 mt-2`,children:[(0,l.jsx)(`div`,{className:`rounded-md border px-4 py-2 text-sm`,children:`@radix-ui/react-dialog`}),(0,l.jsx)(`div`,{className:`rounded-md border px-4 py-2 text-sm`,children:`@radix-ui/react-dropdown-menu`})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Toggle`});await u(e.queryByText(`@radix-ui/react-dialog`)).not.toBeInTheDocument(),await t.click(n),await u(e.getByText(`@radix-ui/react-dialog`)).toBeVisible(),await t.click(n),await u(e.queryByText(`@radix-ui/react-dialog`)).not.toBeInTheDocument()}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Collapsible className="w-72">
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-sm font-medium">Starred repositories</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm">
            <ChevronsUpDown className="size-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 text-sm mt-2">
        @radix-ui/react-collapsible
      </div>
      <CollapsibleContent className="space-y-2 mt-2">
        <div className="rounded-md border px-4 py-2 text-sm">
          @radix-ui/react-dialog
        </div>
        <div className="rounded-md border px-4 py-2 text-sm">
          @radix-ui/react-dropdown-menu
        </div>
      </CollapsibleContent>
    </Collapsible>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const trigger = canvas.getByRole("button", {
      name: "Toggle"
    });
    // Radix unmounts CollapsibleContent's children while closed.
    await expect(canvas.queryByText("@radix-ui/react-dialog")).not.toBeInTheDocument();
    await userEvent.click(trigger);
    await expect(canvas.getByText("@radix-ui/react-dialog")).toBeVisible();
    await userEvent.click(trigger);
    await expect(canvas.queryByText("@radix-ui/react-dialog")).not.toBeInTheDocument();
  }
}`,...f.parameters?.docs?.source}}},p=[`Default`]}))();export{f as Default,p as __namedExportsOrder,d as default};