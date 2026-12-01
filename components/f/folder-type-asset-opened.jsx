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
		"content": `<style>.dpwve7bxu {
  fill: var(--svg-color--414141, #414141);
  d: path("M13.94 13.33h13.12a.6.6 0 0 1 .62.6v13.13a.6.6 0 0 1-.62.62H13.94a.6.6 0 0 1-.61-.62V13.94a.6.6 0 0 1 .6-.62");
}

.evepxkblz {
  cx: 20.5px;
  cy: 20.5px;
  r: 1.12px;
  fill: var(--svg-color--c2c2c2, #c2c2c2);
}

.lc271i1hm {
  width: 21px;
  height: 21px;
  x: 10px;
  y: 10px;
  fill: var(--svg-color--414141, #414141);
  rx: 2.76px;
  ry: 2.76px;
}

.mvsfjpboy {
  cx: 20.5px;
  cy: 20.5px;
  r: 2.82px;
  fill: var(--svg-color--414141, #414141);
}

.p1_ssxbju {
  fill: var(--svg-color--d87c7c, #d87c7c);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.p7n6g6r_y {
  fill: var(--svg-color--c2c2c2, #c2c2c2);
  d: path("M13.94 11.93h13.12a2 2 0 0 1 2.01 2v13.13a2 2 0 0 1-2 2.02H13.93a2 2 0 0 1-2.02-2.02V13.94a2 2 0 0 1 2.02-2.01");
}

.q60l0tb7f {
  fill: var(--svg-color--d87c7c, #d87c7c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.xgy3nvddu {
  fill: var(--svg-color--c2c2c2, #c2c2c2);
  d: path("M25.75 21.2h-1.1a4 4 0 0 1-.74 1.77l.78.78a.7.7 0 1 1-.99.99l-.78-.79a4 4 0 0 1-1.76.71v1.13a.7.7 0 0 1-1.4 0v-1.14a4 4 0 0 1-1.73-.73l-.82.82a.7.7 0 1 1-1-1l.83-.82a4 4 0 0 1-.7-1.72h-1.17a.7.7 0 1 1 0-1.4h1.17a4 4 0 0 1 .7-1.72l-.82-.83a.7.7 0 1 1 1-.99l.81.82a4 4 0 0 1 1.73-.73V15.2a.7.7 0 0 1 1.4 0v1.13a4 4 0 0 1 1.76.7l.79-.78a.7.7 0 0 1 .99 1l-.78.77a4 4 0 0 1 .74 1.77h1.1a.7.7 0 0 1 0 1.4Z");
}
</style><path class="q60l0tb7f"/><path class="p1_ssxbju"/><g transform="translate(-1.1 -1.1)"><rect class="lc271i1hm"/><path class="p7n6g6r_y"/><path class="dpwve7bxu"/><path class="xgy3nvddu"/><circle class="mvsfjpboy"/><circle class="evepxkblz"/></g>`,
		"fallback": "vscode-icons:folder-type-asset-opened",
	});
}

export default Component;
