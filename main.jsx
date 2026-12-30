import React from 'react';
import ReactDOM from 'react-dom/client';
import {lif_url_parse, html_elm_frag_append} from 'lif-kernel/util';
import {sites} from './sites.js';
import style from './style.css' with {type: 'css'};

const App = ()=>{
  let entries = Object.entries(sites);
  return (
    <div className="container">
    <a className="lif-logo" href="https://github.com/lif-zone/lif-coin">
      <img src="/.lif/npm/lif-kernel/lif.svg" />
    </a>
    <a className="github-link" href="https://github.com/lif-zone/lif-start">
      <img src="/.lif/git/github.com/primer/octicons/icons/mark-github-24.svg" />
    </a>
    <div className="grid">
      {entries.map(([key, site])=>
        <a key={key} className="card" onClick={()=>{
          window.location = lif_url_parse(site.url); }}>
          {site.icon
            ? <img className="card-icon" src={site.icon} />
            : <div className="card-icon placeholder">{site.title[0]}</div>
          }
          <span className="card-title">{site.title}</span>
        </a>
      )}
    </div>
    </div>
  );
};

function main(){
  document.adoptedStyleSheets.push(style);
  // viewport for mobile
  html_elm_frag_append(document.head, `
    <meta name=viewport content='width=device-width, initial-scale=1' />
  `);
  // start app
  let _root = document.body.appendChild(document.createElement('div'));
  let root = ReactDOM.createRoot(_root);
  root.render(<App />);
}

main();
