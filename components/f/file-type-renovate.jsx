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
		"content": `<style>.d8c4xwb-h {
  fill: var(--svg-color--073c8c, #073c8c);
  d: path("M84.6 141.36v-1.45a3 3 0 0 1 3.02-3.02h16.8a3 3 0 0 1 3.02 3.02v1.45z");
}

.d8nrx7b2k {
  cx: 76.23px;
  cy: 79.25px;
  r: 1.66px;
  fill: var(--svg-color--073c8c, #073c8c);
}

.e7__q7_5s {
  width: 89.54px;
  height: 32.33px;
  x: 53.72px;
  y: 70.24px;
  rx: 9.25px;
}

.f-k9amb9h {
  cx: 100.7px;
  cy: 100.51px;
  r: 100.45px;
  fill: var(--svg-color--308be3, #308be3);
}

.gh_r8xd7y {
  fill: var(--svg-color--073c8c, #073c8c);
  d: path("M84.17 144.88h24.14l3.06 32.1a15.13 15.13 0 0 1-30.26 0z");
}

.h95oustcc {
  stroke: var(--svg-color--073c8c, #073c8c);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--3-54px, 3.54px);
  d: path("m71.55 84.69l-40 40M83.6 86.15l40-40m-23.5 40l-40 40m51.3-39.57l40-40m-25.19 41.46l-40 40");
}

.kjdf521iu {
  cx: 131.51px;
  cy: 82.27px;
  r: 1.66px;
  fill: var(--svg-color--073c8c, #073c8c);
}

.nnkqqib0y {
  fill: var(--svg-color--d6e9fb, #d6e9fb);
  d: path("M84.17 141.84h24.15v2.56H84.17z");
}

.oud2dtqlq {
  fill: none;
  stroke: var(--svg-color--073c8c, #073c8c);
  stroke-width: var(--svg-stroke-width--3-5px, 3.5px);
  d: path("M143.26 86.94h.19a10.43 10.43 0 0 1 10.43 10.42v10.28a17 17 0 0 1-17 17h-33.29a7.24 7.24 0 0 0-7.24 7.24v6.01");
}

.th-itdh0a {
  fill: var(--svg-color--d6e9fb, #d6e9fb);
  d: path("M59.61 72V47.57a9 9 0 0 1 8.99-8.99a9 9 0 0 1 8.99 8.99v6.79a6.03 6.03 0 0 0 12.06 0V37.41a8.8 8.8 0 0 1 8.81-8.82h.33a8.8 8.8 0 0 1 8.81 8.82v11.92a6.13 6.13 0 0 0 12.26 0V25.64a8.76 8.76 0 0 1 8.76-8.76a8.76 8.76 0 0 1 8.75 8.76V72z");
}

.w5rpi09wm {
  width: 89.54px;
  height: 32.33px;
  x: 53.72px;
  y: 70.24px;
  fill: var(--svg-color--d6e9fb, #d6e9fb);
  stroke: var(--svg-color--073c8c, #073c8c);
  stroke-width: var(--svg-stroke-width--3-33px, 3.33px);
  rx: 9.25px;
}
</style><defs><clipPath id="SVGuXOAYRnO"><rect class="e7__q7_5s"/></clipPath></defs><g transform="rotate(-45 17.42 12.63)scale(.13937)"><circle class="f-k9amb9h"/><path class="th-itdh0a"/><rect class="w5rpi09wm"/><path clip-path="url(#SVGuXOAYRnO)" class="h95oustcc"/><circle class="d8nrx7b2k"/><circle class="kjdf521iu"/><path class="oud2dtqlq"/><path class="d8c4xwb-h"/><path class="nnkqqib0y"/><path class="gh_r8xd7y"/></g>`,
		"fallback": "vscode-icons:file-type-renovate",
	});
}

export default Component;
