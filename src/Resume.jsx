import React from "react";
import {profile as p,asset} from "./data";
import cv from "./resume.json";

function Entries({title,items}){
 return <section><h2>{title}</h2>{items.map(item=>
  <div className="entry" key={item.title}>
   <div className="flex flex-wrap items-baseline justify-between gap-2"><h3>{item.title}</h3><span>{item.date}</span></div>
   <div className="stack">{item.stack}</div>
   <ul>{item.points.map(point=><li key={point}>{point}</li>)}</ul>
  </div>)}</section>
}
export default function Resume(){
 return <div className="cv">
  <div className="cvHead">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div><h1>{p.name}</h1><em>{p.role}</em></div>
      <a className="download" href={asset(p.resume)} download="Jahanvi_Soni-Resume.pdf">Download PDF ↓</a>
    </div>
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <a href={'mailto:'+p.email}>{p.email}</a><a href={'tel:+91'+p.phone}>+91-{p.phone}</a>
      <span>Ahmedabad, Gujarat</span><a href={p.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
    </div>
  </div>
  <section><h2>Professional summary</h2><p>{cv.summary}</p></section>
  <section><h2>Technical skills</h2>{cv.skills.map(([name,items])=>
    <div className="skillLine" key={name}><strong>{name}</strong><span>{items}</span></div>)}</section>
  <Entries title="Professional experience" items={cv.experience}/>
  <Entries title="Projects" items={cv.projects}/>
  <section><h2>Education</h2><h3>B.Tech – Computer Science Engineering</h3>
   <p>Geetanjali Institute of Technical Studies, Udaipur<br/>2021 – 2025 · CGPA 8.6 / 10</p></section>
  <section><h2>Certifications</h2><ul><li>L&amp;T Skill Enhancement &amp; Employability Program</li><li>Google Cloud Study Jam &amp; Generative AI</li></ul></section>
 </div>
}
