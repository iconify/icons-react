import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hj_ym85xw {
  fill: var(--svg-color--c9e9ec, #c9e9ec);
  fill-rule: evenodd;
  d: path("m19.26 20.32l7.83-4.51l-7.84-4.5l-7.81 4.5z");
}

.jcmvogbvo {
  fill: var(--svg-color--7bd0db, #7bd0db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.js0tmnbgr {
  fill: var(--svg-color--326de6, #326de6);
  fill-rule: evenodd;
  d: path("M21.13 23.8a.55.55 0 0 1-.72-.12l-.1-.23l-.18-3.33a6.2 6.2 0 0 1 3.67 1.78Zm-2.78-.43a.56.56 0 0 1-.55.53l-.25-.06l-2.71-1.94a6 6 0 0 1 3.04-1.67l.65-.13ZM25.98 22l.2-.18v-.04a.5.5 0 0 1 .1-.3a6 6 0 0 1 .92-.64l.19-.1l.34-.2l.1-.08q.04-.02.04-.04a.7.7 0 0 0 .15-.92a.6.6 0 0 0-.47-.23a1 1 0 0 0-.45.17l-.04.04l-.1.08l-.27.28l-.14.15a5 5 0 0 1-.82.73a.3.3 0 0 1-.18.06l-.12-.02h-.04l-.24.16a10 10 0 0 0-.84-.77a8 8 0 0 0-4.26-1.7l-.02-.26l-.05-.04a.4.4 0 0 1-.16-.27a7 7 0 0 1 .06-1.1v-.02l.04-.2l.06-.39V16a.62.62 0 0 0-1.08-.47a.7.7 0 0 0-.18.47v.16a1 1 0 0 0 .06.4l.04.2v.01a5 5 0 0 1 .06 1.1a.4.4 0 0 1-.16.27l-.04.04l-.02.26a11 11 0 0 0-1.1.17a8 8 0 0 0-4.04 2.28l-.2-.14h-.05l-.12.02a.3.3 0 0 1-.18-.06a5 5 0 0 1-.82-.76l-.14-.14l-.27-.28l-.1-.09q-.04-.02-.04-.04a.7.7 0 0 0-.45-.17a.6.6 0 0 0-.47.23a.7.7 0 0 0 .14.92l.04.02l.1.08l.35.2l.18.1a6 6 0 0 1 .92.63a.4.4 0 0 1 .1.3v.05l.2.18l-.1.17a8 8 0 0 0-.61 1.17l1.16 1.44a6 6 0 0 1 .7-1.6l2.43 2.17a.54.54 0 0 1 .06.76a.4.4 0 0 1-.25.16l-1.4.4l.7.87a1.3 1.3 0 0 0 1 .47h5.97a1.3 1.3 0 0 0 .99-.48l.65-.83l-1.44-.4a.55.55 0 0 1-.38-.66l.12-.22l2.47-2.23a7 7 0 0 1 .7 1.66l1.19-1.5a9 9 0 0 0-.69-1.28");
}

.jy4ao7bnf {
  fill: var(--svg-color--1fbfcf, #1fbfcf);
  fill-rule: evenodd;
  d: path("M15.4 27.47a1.3 1.3 0 0 0 .98.48l5.98-.01a1.3 1.3 0 0 0 .99-.48l3.64-4.59a1.3 1.3 0 0 0 .1-.66v-6.4l-7.83 4.5l-7.82-4.5v6.4a1 1 0 0 0 .24.68Z");
}

.os4al4bte {
  fill: var(--svg-color--fff, #fff);
  fill-rule: evenodd;
  d: path("M31 31.03V10.56H10v20.45z");
}

.pqcus_bqr {
  fill: var(--svg-color--326de6, #326de6);
  fill-rule: evenodd;
  d: path("M20.52 10.58a2 2 0 0 0-.84.19l-6.87 3.28a2 2 0 0 0-1.06 1.32l-1.7 7.37a2 2 0 0 0 .38 1.66l4.75 5.9a2 2 0 0 0 1.5.72h7.63a2 2 0 0 0 1.5-.72l4.76-5.9a2 2 0 0 0 .38-1.66l-1.7-7.37a2 2 0 0 0-1.06-1.32l-6.84-3.28a2 2 0 0 0-.83-.2m0 .65a1 1 0 0 1 .56.12l6.87 3.27a1.3 1.3 0 0 1 .7.88l1.7 7.38a1.3 1.3 0 0 1-.26 1.1l-4.75 5.92a1.3 1.3 0 0 1-1.02.48H16.7a1.3 1.3 0 0 1-1.02-.48l-4.75-5.91a1.4 1.4 0 0 1-.26-1.11l1.7-7.38a1.3 1.3 0 0 1 .7-.88l6.88-3.29a2 2 0 0 1 .57-.1");
}

.sqptzu6jl {
  fill: var(--svg-color--7bd0db, #7bd0db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><defs><mask id="SVGynE5VgHC" width="21" height="20.45" x="10" y="10.57" maskUnits="userSpaceOnUse"><path class="os4al4bte"/></mask></defs><path class="jcmvogbvo"/><path class="sqptzu6jl"/><g mask="url(#SVGynE5VgHC)" transform="translate(-1.15 -1.18)"><path class="pqcus_bqr"/></g><path class="jy4ao7bnf"/><path class="hj_ym85xw"/><path class="js0tmnbgr"/>`,
		"fallback": "vscode-icons:folder-type-minikube-opened",
	});
}

export default Component;
