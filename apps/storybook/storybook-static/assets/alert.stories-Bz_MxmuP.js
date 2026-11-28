import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,a as r,g as i,o as a}from"./dist-Bm2S4ahA.js";import{_ as o,l as s,t as c}from"./lucide-react-DMIQHxpL.js";var l,u,d,f,p,m,h;e((()=>{n(),c(),l=t(),{expect:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/Alert`,component:r,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`destructive`]}},parameters:{controls:{disable:!0}}},f={render:()=>(0,l.jsxs)(r,{className:`w-96`,children:[(0,l.jsx)(s,{className:`size-4`}),(0,l.jsx)(i,{children:`Heads up!`}),(0,l.jsx)(a,{children:`You can add components to your app using the CLI.`})]}),play:async({canvas:e})=>{await u(e.getByRole(`alert`)).toBeInTheDocument(),await u(e.getByText(`Heads up!`)).toBeInTheDocument(),await u(e.getByText(`You can add components to your app using the CLI.`)).toBeInTheDocument()}},p={render:()=>(0,l.jsxs)(r,{variant:`destructive`,className:`w-96`,children:[(0,l.jsx)(o,{className:`size-4`}),(0,l.jsx)(i,{children:`Error`}),(0,l.jsx)(a,{children:`Your session has expired. Please log in again.`})]})},m={name:`All Variants`,render:()=>(0,l.jsxs)(`div`,{className:`flex flex-col gap-4 w-96`,children:[(0,l.jsxs)(r,{children:[(0,l.jsx)(s,{className:`size-4`}),(0,l.jsx)(i,{children:`Default`}),(0,l.jsx)(a,{children:`Informational message for the user.`})]}),(0,l.jsxs)(r,{variant:`destructive`,children:[(0,l.jsx)(o,{className:`size-4`}),(0,l.jsx)(i,{children:`Destructive`}),(0,l.jsx)(a,{children:`Something went wrong. Please try again.`})]})]})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Alert className="w-96">
      <Terminal className="size-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the CLI.
      </AlertDescription>
    </Alert>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole("alert")).toBeInTheDocument();
    await expect(canvas.getByText("Heads up!")).toBeInTheDocument();
    await expect(canvas.getByText("You can add components to your app using the CLI.")).toBeInTheDocument();
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="destructive" className="w-96">
      <AlertCircle className="size-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "All Variants",
  render: () => <div className="flex flex-col gap-4 w-96">
      <Alert>
        <Terminal className="size-4" />
        <AlertTitle>Default</AlertTitle>
        <AlertDescription>Informational message for the user.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertCircle className="size-4" />
        <AlertTitle>Destructive</AlertTitle>
        <AlertDescription>Something went wrong. Please try again.</AlertDescription>
      </Alert>
    </div>
}`,...m.parameters?.docs?.source}}},h=[`Default`,`Destructive`,`AllVariants`]}))();export{m as AllVariants,f as Default,p as Destructive,h as __namedExportsOrder,d as default};