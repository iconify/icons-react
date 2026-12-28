import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sudo-1bgw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 18C11 18.5523 10.5523 19 10 19C9.4477 19 9 18.5523 9 18C9 17.4477 9.4477 17 10 17C10.5523 17 11 17.4477 11 18Z");
  stroke: none;
}

.suvpwnrsd {
  d: path("M16.5 13L16.5 11C16.5 9.8954 17.3954 9 18.5 9C19.6046 9 20.5 9.8954 20.5 11L20.5 13");
}

.z3-0d6k-w {
  stroke-opacity: 0.4;
  d: path("M7.3333 15.0186C8.0667 14.3626 9.0161 14 10 14C10.3379 14 10.6744 14.0428 11.0015 14.1274M4.6667 12.0372C6.1334 10.7253 8.0322 10 10 10C10.7927 10 11.5809 10.1178 12.339 10.3496M2 9.0557C4.2001 7.0879 7.0483 6 10 6C11.4491 6 12.8862 6.2625 14.2417 6.7747");
}

.zb3gw_byk {
  fill: currentColor;
  d: path("M14 14C14 12.8954 14.8954 12 16 12L21 12C22.1046 12 23 12.8954 23 14L23 17C23 18.1046 22.1046 19 21 19L16 19C14.8954 19 14 18.1046 14 17Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="z3-0d6k-w"/><path class="sudo-1bgw"/><path class="zb3gw_byk"/><path class="suvpwnrsd"/></g>`,
		"fallback": "keyline-icons:wifi-lock-duotone",
	});
}

export default Component;
