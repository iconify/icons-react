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
		"content": `<style>.aibolmbqv {
  width: 9.61px;
  height: 14px;
  x: 19px;
  y: 13.43px;
  fill: var(--svg-color--aa83d5, #aa83d5);
  ry: 0px;
}

.ca6nfdb-y {
  cx: 23.8px;
  cy: 28.65px;
  r: 0.65px;
  fill: var(--svg-color--aa83d5, #aa83d5);
}

.d6w19obvd {
  fill: var(--svg-color--8146c0, #8146c0);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.g2g5-ha_c {
  width: 11.6px;
  height: 17.89px;
  x: 18px;
  y: 11.7px;
  fill: var(--svg-color--381d55, #381d55);
  stroke: var(--svg-color--381d55, #381d55);
  stroke-width: var(--svg-stroke-width--0-76px, 0.76px);
  ry: 2.24px;
}

.h2r_zxyzz {
  width: 2.86px;
  height: 0.45px;
  x: 22.35px;
  y: 12.27px;
  fill: var(--svg-color--aa83d5, #aa83d5);
  ry: 0.22px;
}
</style><path class="d6w19obvd"/><g transform="translate(-.15 -.15)"><rect class="g2g5-ha_c"/><rect class="aibolmbqv"/><circle class="ca6nfdb-y"/><rect class="h2r_zxyzz"/></g>`,
		"fallback": "vscode-icons:folder-type-mobile",
	});
}

export default Component;
