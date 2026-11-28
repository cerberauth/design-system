import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Bn as r,Hn as i,Rn as a,Un as o,Vn as s,Wn as c,zn as l}from"./dist-Bm2S4ahA.js";function u({children:e}){return(0,d.jsxs)(i,{children:[e,(0,d.jsx)(c,{className:`relative flex flex-col gap-2 p-0 static`})]})}var d,f,p,m,h,g,_;e((()=>{n(),d=t(),{expect:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/Toast`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},m={render:()=>(0,d.jsx)(u,{children:(0,d.jsxs)(a,{open:!0,children:[(0,d.jsxs)(`div`,{className:`grid gap-1`,children:[(0,d.jsx)(o,{children:`Scheduled`}),(0,d.jsx)(s,{children:`Your event has been scheduled for tomorrow.`})]}),(0,d.jsx)(r,{})]})}),play:async({canvas:e})=>{await f(e.getByText(`Scheduled`)).toBeInTheDocument(),await f(e.getByText(`Your event has been scheduled for tomorrow.`)).toBeInTheDocument(),await f(e.getByRole(`button`,{name:`Close`})).toBeInTheDocument()}},h={name:`With action`,render:()=>(0,d.jsx)(u,{children:(0,d.jsxs)(a,{open:!0,children:[(0,d.jsxs)(`div`,{className:`grid gap-1`,children:[(0,d.jsx)(o,{children:`Uh oh! Something went wrong.`}),(0,d.jsx)(s,{children:`There was a problem with your request.`})]}),(0,d.jsx)(l,{altText:`Try again`,children:`Try again`}),(0,d.jsx)(r,{})]})}),play:async({canvas:e})=>{await f(e.getByRole(`button`,{name:`Try again`})).toBeInTheDocument()}},g={render:()=>(0,d.jsx)(u,{children:(0,d.jsxs)(a,{open:!0,variant:`destructive`,children:[(0,d.jsxs)(`div`,{className:`grid gap-1`,children:[(0,d.jsx)(o,{children:`Error`}),(0,d.jsx)(s,{children:`Your session has expired. Please log in again.`})]}),(0,d.jsx)(l,{altText:`Login`,children:`Login`}),(0,d.jsx)(r,{})]})})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <ToastDemo>
      <Toast open>
        <div className="grid gap-1">
          <ToastTitle>Scheduled</ToastTitle>
          <ToastDescription>
            Your event has been scheduled for tomorrow.
          </ToastDescription>
        </div>
        <ToastClose />
      </Toast>
    </ToastDemo>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText("Scheduled")).toBeInTheDocument();
    await expect(canvas.getByText("Your event has been scheduled for tomorrow.")).toBeInTheDocument();
    await expect(canvas.getByRole("button", {
      name: "Close"
    })).toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "With action",
  render: () => <ToastDemo>
      <Toast open>
        <div className="grid gap-1">
          <ToastTitle>Uh oh! Something went wrong.</ToastTitle>
          <ToastDescription>There was a problem with your request.</ToastDescription>
        </div>
        <ToastAction altText="Try again">Try again</ToastAction>
        <ToastClose />
      </Toast>
    </ToastDemo>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole("button", {
      name: "Try again"
    })).toBeInTheDocument();
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <ToastDemo>
      <Toast open variant="destructive">
        <div className="grid gap-1">
          <ToastTitle>Error</ToastTitle>
          <ToastDescription>Your session has expired. Please log in again.</ToastDescription>
        </div>
        <ToastAction altText="Login">Login</ToastAction>
        <ToastClose />
      </Toast>
    </ToastDemo>
}`,...g.parameters?.docs?.source}}},_=[`Default`,`WithAction`,`Destructive`]}))();export{m as Default,g as Destructive,h as WithAction,_ as __namedExportsOrder,p as default};