import{n as e}from"./chunk-BneVvdWh.js";import{t}from"./jsx-runtime-CWHGkrjl.js";import{$n as n,Cn as r}from"./dist-Bm2S4ahA.js";var i,a,o,s,c,l,u;e((()=>{n(),i=t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Skeleton`,component:r,tags:[`autodocs`],parameters:{controls:{disable:!0}}},s={render:()=>(0,i.jsx)(r,{className:`h-4 w-48`}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="skeleton"]`);await a(t).toBeInTheDocument(),await a(t).toHaveClass(`animate-pulse`)}},c={name:`Card skeleton`,render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-3 w-72`,children:[(0,i.jsx)(r,{className:`h-40 w-full rounded-lg`}),(0,i.jsx)(r,{className:`h-4 w-3/4`}),(0,i.jsx)(r,{className:`h-4 w-1/2`})]})},l={name:`Profile skeleton`,render:()=>(0,i.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,i.jsx)(r,{className:`size-10 rounded-full`}),(0,i.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,i.jsx)(r,{className:`h-4 w-32`}),(0,i.jsx)(r,{className:`h-3 w-24`})]})]})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Skeleton className="h-4 w-48" />,
  play: async ({
    canvasElement
  }) => {
    const skeleton = canvasElement.querySelector('[data-slot="skeleton"]');
    await expect(skeleton).toBeInTheDocument();
    await expect(skeleton).toHaveClass("animate-pulse");
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Card skeleton",
  render: () => <div className="flex flex-col gap-3 w-72">
      <Skeleton className="h-40 w-full rounded-lg" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Profile skeleton",
  render: () => <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
}`,...l.parameters?.docs?.source}}},u=[`Default`,`CardSkeleton`,`ProfileSkeleton`]}))();export{c as CardSkeleton,s as Default,l as ProfileSkeleton,u as __namedExportsOrder,o as default};