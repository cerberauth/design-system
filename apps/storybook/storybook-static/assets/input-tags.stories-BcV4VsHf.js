import{a as e,n as t}from"./chunk-BneVvdWh.js";import{t as n}from"./iframe-D6e1-1jM.js";import{t as r}from"./jsx-runtime-CWHGkrjl.js";import{$n as i,yt as a}from"./dist-Bm2S4ahA.js";var o,s,c,l,u,d,f;t((()=>{i(),o=e(n()),s=r(),{expect:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/InputTags`,component:a,tags:[`autodocs`],parameters:{controls:{disable:!0}}},u={render:()=>{let[e,t]=(0,o.useState)([`react`,`typescript`]);return(0,s.jsx)(`div`,{className:`w-80`,children:(0,s.jsx)(a,{value:e,onChange:t,placeholder:`Add a tag...`})})},play:async({canvas:e,userEvent:t})=>{await c(e.getByText(`react`)).toBeInTheDocument(),await c(e.getByText(`typescript`)).toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:`Remove react`})),await c(e.queryByText(`react`)).not.toBeInTheDocument();let n=e.getByPlaceholderText(`Add a tag...`);await t.type(n,`storybook{Enter}`),await c(e.getByText(`storybook`)).toBeInTheDocument(),await c(n).toHaveValue(``)}},d={render:()=>{let[e,t]=(0,o.useState)([]);return(0,s.jsx)(`div`,{className:`w-80`,children:(0,s.jsx)(a,{value:e,onChange:t,placeholder:`Type and press Enter...`})})}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [tags, setTags] = useState<string[]>(["react", "typescript"]);
    return <div className="w-80">
        <InputTags value={tags} onChange={setTags} placeholder="Add a tag..." />
      </div>;
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByText("react")).toBeInTheDocument();
    await expect(canvas.getByText("typescript")).toBeInTheDocument();

    // Remove a tag via its remove button.
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove react"
    }));
    await expect(canvas.queryByText("react")).not.toBeInTheDocument();

    // Type a new tag and press Enter to add it.
    const input = canvas.getByPlaceholderText("Add a tag...");
    await userEvent.type(input, "storybook{Enter}");
    await expect(canvas.getByText("storybook")).toBeInTheDocument();
    await expect(input).toHaveValue("");
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [tags, setTags] = useState<string[]>([]);
    return <div className="w-80">
        <InputTags value={tags} onChange={setTags} placeholder="Type and press Enter..." />
      </div>;
  }
}`,...d.parameters?.docs?.source}}},f=[`Default`,`Empty`]}))();export{u as Default,d as Empty,f as __namedExportsOrder,l as default};