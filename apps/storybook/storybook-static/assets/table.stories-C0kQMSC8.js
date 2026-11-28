import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,An as r,Dn as i,En as a,Mn as o,On as s,Tn as c,b as l,jn as u,kn as d}from"./dist-Bm2S4ahA.js";var f,p,m,h,g,_,v;e((()=>{n(),f=t(),{expect:p}=__STORYBOOK_MODULE_TEST__,m=[{id:`INV-001`,status:`Paid`,method:`Credit Card`,amount:`$250.00`},{id:`INV-002`,status:`Pending`,method:`PayPal`,amount:`$150.00`},{id:`INV-003`,status:`Paid`,method:`Bank Transfer`,amount:`$350.00`},{id:`INV-004`,status:`Failed`,method:`Credit Card`,amount:`$50.00`}],h={Paid:`default`,Pending:`secondary`,Failed:`destructive`},g={title:`Components/Table`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},_={render:()=>(0,f.jsxs)(c,{children:[(0,f.jsx)(i,{children:`A list of recent invoices.`}),(0,f.jsx)(u,{children:(0,f.jsxs)(o,{children:[(0,f.jsx)(r,{children:`Invoice`}),(0,f.jsx)(r,{children:`Status`}),(0,f.jsx)(r,{children:`Method`}),(0,f.jsx)(r,{className:`text-right`,children:`Amount`})]})}),(0,f.jsx)(a,{children:m.map(e=>(0,f.jsxs)(o,{children:[(0,f.jsx)(s,{className:`font-mono`,children:e.id}),(0,f.jsx)(s,{children:(0,f.jsx)(l,{variant:h[e.status]??`outline`,children:e.status})}),(0,f.jsx)(s,{children:e.method}),(0,f.jsx)(s,{className:`text-right`,children:e.amount})]},e.id))}),(0,f.jsx)(d,{children:(0,f.jsxs)(o,{children:[(0,f.jsx)(s,{colSpan:3,children:`Total`}),(0,f.jsx)(s,{className:`text-right`,children:`$800.00`})]})})]}),play:async({canvas:e})=>{await p(e.getByRole(`table`)).toBeInTheDocument(),await p(e.getByText(`INV-001`)).toBeInTheDocument(),await p(e.getByText(`Pending`)).toBeInTheDocument(),await p(e.getByText(`Total`)).toBeInTheDocument(),await p(e.getByText(`$800.00`)).toBeInTheDocument(),await p(e.getAllByRole(`row`)).toHaveLength(6)}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Table>
      <TableCaption>A list of recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map(inv => <TableRow key={inv.id}>
            <TableCell className="font-mono">{inv.id}</TableCell>
            <TableCell>
              <Badge variant={statusVariant[inv.status] ?? "outline"}>
                {inv.status}
              </Badge>
            </TableCell>
            <TableCell>{inv.method}</TableCell>
            <TableCell className="text-right">{inv.amount}</TableCell>
          </TableRow>)}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$800.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole("table")).toBeInTheDocument();
    await expect(canvas.getByText("INV-001")).toBeInTheDocument();
    await expect(canvas.getByText("Pending")).toBeInTheDocument();
    await expect(canvas.getByText("Total")).toBeInTheDocument();
    await expect(canvas.getByText("$800.00")).toBeInTheDocument();
    await expect(canvas.getAllByRole("row")).toHaveLength(6); // header + 4 invoices + footer
  }
}`,..._.parameters?.docs?.source}}},v=[`Default`]}))();export{_ as Default,v as __namedExportsOrder,g as default};