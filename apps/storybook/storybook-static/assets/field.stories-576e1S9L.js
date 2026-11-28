import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,F as r,at as i,ct as a,it as o,lt as s,ot as c,st as l,ut as u,vt as d}from"./dist-Bm2S4ahA.js";var f,p,m,h,g,_,v,y;e((()=>{n(),f=t(),{expect:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/Field`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},h={render:()=>(0,f.jsxs)(o,{className:`w-80`,children:[(0,f.jsx)(a,{htmlFor:`email`,children:`Email address`}),(0,f.jsx)(d,{id:`email`,type:`email`,placeholder:`you@example.com`}),(0,f.jsx)(i,{children:`We'll never share your email.`})]}),play:async({canvas:e})=>{await p(e.getByLabelText(`Email address`)).toBeInTheDocument(),await p(e.getByText(`We'll never share your email.`)).toBeInTheDocument()}},g={name:`With error`,render:()=>(0,f.jsxs)(o,{className:`w-80`,children:[(0,f.jsx)(a,{htmlFor:`username`,children:`Username`}),(0,f.jsx)(d,{id:`username`,defaultValue:`ab`,"aria-invalid":!0}),(0,f.jsx)(c,{children:`Username must be at least 3 characters.`})]}),play:async({canvas:e})=>{await p(e.getByLabelText(`Username`)).toHaveAttribute(`aria-invalid`,`true`),await p(e.getByText(`Username must be at least 3 characters.`)).toBeInTheDocument()}},_={name:`FieldSet`,render:()=>(0,f.jsxs)(u,{className:`w-80`,children:[(0,f.jsx)(s,{children:`Account preferences`}),(0,f.jsxs)(l,{children:[(0,f.jsxs)(o,{children:[(0,f.jsx)(a,{htmlFor:`name`,children:`Full name`}),(0,f.jsx)(d,{id:`name`,placeholder:`John Doe`})]}),(0,f.jsxs)(o,{children:[(0,f.jsx)(a,{htmlFor:`email2`,children:`Email`}),(0,f.jsx)(d,{id:`email2`,type:`email`,placeholder:`john@example.com`}),(0,f.jsx)(i,{children:`Used for login and notifications.`})]})]})]})},v={name:`Horizontal orientation`,render:()=>(0,f.jsx)(`div`,{className:`w-96`,children:(0,f.jsxs)(l,{children:[(0,f.jsxs)(o,{orientation:`horizontal`,children:[(0,f.jsxs)(a,{htmlFor:`notifications`,children:[(0,f.jsx)(r,{id:`notifications`}),`Email notifications`]}),(0,f.jsx)(i,{children:`Receive updates via email.`})]}),(0,f.jsxs)(o,{orientation:`horizontal`,children:[(0,f.jsxs)(a,{htmlFor:`marketing`,children:[(0,f.jsx)(r,{id:`marketing`}),`Marketing emails`]}),(0,f.jsx)(i,{children:`Tips and product updates.`})]})]})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`checkbox`,{name:/Email notifications/});await p(n).toHaveAttribute(`aria-checked`,`false`),await t.click(n),await p(n).toHaveAttribute(`aria-checked`,`true`)}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Field className="w-80">
      <FieldLabel htmlFor="email">Email address</FieldLabel>
      <Input id="email" type="email" placeholder="you@example.com" />
      <FieldDescription>We&apos;ll never share your email.</FieldDescription>
    </Field>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByLabelText("Email address")).toBeInTheDocument();
    await expect(canvas.getByText("We'll never share your email.")).toBeInTheDocument();
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "With error",
  render: () => <Field className="w-80">
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input id="username" defaultValue="ab" aria-invalid />
      <FieldError>Username must be at least 3 characters.</FieldError>
    </Field>,
  play: async ({
    canvas
  }) => {
    const input = canvas.getByLabelText("Username");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByText("Username must be at least 3 characters.")).toBeInTheDocument();
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "FieldSet",
  render: () => <FieldSet className="w-80">
      <FieldLegend>Account preferences</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Full name</FieldLabel>
          <Input id="name" placeholder="John Doe" />
        </Field>
        <Field>
          <FieldLabel htmlFor="email2">Email</FieldLabel>
          <Input id="email2" type="email" placeholder="john@example.com" />
          <FieldDescription>Used for login and notifications.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Horizontal orientation",
  render: () => <div className="w-96">
      <FieldGroup>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="notifications">
            <Checkbox id="notifications" />
            Email notifications
          </FieldLabel>
          <FieldDescription>Receive updates via email.</FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="marketing">
            <Checkbox id="marketing" />
            Marketing emails
          </FieldLabel>
          <FieldDescription>Tips and product updates.</FieldDescription>
        </Field>
      </FieldGroup>
    </div>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const notifications = canvas.getByRole("checkbox", {
      name: /Email notifications/
    });
    await expect(notifications).toHaveAttribute("aria-checked", "false");
    await userEvent.click(notifications);
    await expect(notifications).toHaveAttribute("aria-checked", "true");
  }
}`,...v.parameters?.docs?.source}}},y=[`Default`,`WithError`,`FieldSetExample`,`Horizontal`]}))();export{h as Default,_ as FieldSetExample,v as Horizontal,g as WithError,y as __namedExportsOrder,m as default};