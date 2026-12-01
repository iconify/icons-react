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
		"content": `<style>.azwpxsbuk {
  fill: var(--svg-color--ffc107, #ffc107);
  d: path("m26.75 19.17l-.15.1l-2.42 2.4c-.35.36-.27.28-.2.7q.27 1.7.57 3.4v.12l-.53-.27l-2.8-1.44a.4.4 0 0 0-.38-.01l-1.98 1.02l-1.2.62l-.2.08l.04-.23l.43-2.67l.13-.84a.3.3 0 0 0-.1-.3l-1.24-1.22l-1.32-1.31l-.14-.15l.61-.1l3.2-.5a.2.2 0 0 0 .18-.14l1.04-2.07l.6-1.2l.08-.16l.1.18l1.37 2.67q.16.31.34.61a.3.3 0 0 0 .15.1l2.14.33l1.6.23l.05.02Z");
}

.fi_zd0r9l {
  cx: 21px;
  cy: 21px;
  r: 10px;
  fill: var(--svg-color--ffc107, #ffc107);
}

.gg2gvfbwf {
  cx: 21px;
  cy: 21px;
  r: 9px;
  fill: var(--svg-color--1976d2, #1976d2);
}

.syr0i8bwh {
  fill: var(--svg-color--7daad3, #7daad3);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.zljywbcka {
  fill: var(--svg-color--7daad3, #7daad3);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="zljywbcka"/><path class="syr0i8bwh"/><g transform="translate(-1.1 -1.1)"><circle class="fi_zd0r9l"/><circle class="gg2gvfbwf"/><path class="azwpxsbuk"/></g>`,
		"fallback": "vscode-icons:folder-type-favicon-opened",
	});
}

export default Component;
