import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Gt as r,Wt as i,en as a}from"./dist-Bm2S4ahA.js";var o,s,c,l,u,d,f,p;e((()=>{n(),o=t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=Array.from({length:50},(e,t)=>`Tag ${t+1}`),l=[`Sunrise over the mountains`,`Urban geometry`,`Coastal silence`,`Forest in fog`,`Desert dunes at dusk`,`Cityscape at night`,`Ocean reflections`,`Autumn leaves`],u={title:`Components/ScrollArea`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},d={render:()=>(0,o.jsx)(i,{className:`h-64 w-48 rounded-md border p-4`,children:(0,o.jsx)(`div`,{className:`pr-4`,children:c.map(e=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`p`,{className:`text-sm`,children:e}),(0,o.jsx)(a,{className:`my-2`})]},e))})}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{await s(e.getByText(`Tag 1`)).toBeInTheDocument(),await s(e.getByText(`Tag 50`)).toBeInTheDocument();let r=t.querySelector(`[data-slot="scroll-area-viewport"]`);await n.tab(),await s(r).toHaveFocus()}},f={render:()=>(0,o.jsxs)(i,{className:`w-80 whitespace-nowrap rounded-md border`,children:[(0,o.jsx)(`div`,{className:`flex w-max gap-4 p-4`,children:l.map(e=>(0,o.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,o.jsx)(`div`,{className:`h-32 w-48 rounded-md bg-muted flex items-center justify-center`,children:(0,o.jsx)(`span`,{className:`text-xs text-center text-muted-foreground px-2`,children:e})}),(0,o.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:e})]},e))}),(0,o.jsx)(r,{orientation:`horizontal`})]})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollArea className="h-64 w-48 rounded-md border p-4">
      <div className="pr-4">
        {tags.map(tag => <div key={tag}>
            <p className="text-sm">{tag}</p>
            <Separator className="my-2" />
          </div>)}
      </div>
    </ScrollArea>,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    await expect(canvas.getByText("Tag 1")).toBeInTheDocument();
    await expect(canvas.getByText("Tag 50")).toBeInTheDocument();

    // Viewport must be keyboard-focusable so it can be scrolled without a mouse.
    const viewport = canvasElement.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement;
    await userEvent.tab();
    await expect(viewport).toHaveFocus();
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollArea className="w-80 whitespace-nowrap rounded-md border">
      <div className="flex w-max gap-4 p-4">
        {artworks.map(art => <div key={art} className="flex flex-col gap-2">
            <div className="h-32 w-48 rounded-md bg-muted flex items-center justify-center">
              <span className="text-xs text-center text-muted-foreground px-2">{art}</span>
            </div>
            <p className="text-xs text-muted-foreground">{art}</p>
          </div>)}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
}`,...f.parameters?.docs?.source}}},p=[`Vertical`,`Horizontal`]}))();export{f as Horizontal,d as Vertical,p as __namedExportsOrder,u as default};