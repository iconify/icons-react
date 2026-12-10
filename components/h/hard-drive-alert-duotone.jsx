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
		"content": `<style>.gw5653b-p {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M5 12L19 12C21.2091 12 23 13.7909 23 16L23 19C23 21.2091 21.2091 23 19 23L5 23C2.7909 23 1 21.2091 1 19L1 16C1 13.7909 2.7909 12 5 12ZM19 17.5C19 16.6716 18.3284 16 17.5 16C16.6716 16 16 16.6716 16 17.5C16 18.3284 16.6716 19 17.5 19C18.3284 19 19 18.3284 19 17.5Z");
  stroke: none;
}

.hvj5-bv-q {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z");
  stroke: none;
}

.jc2hc9psk {
  stroke-opacity: 0.4;
  d: path("M2.4954 14.3486L4.1448 8.8506C4.6524 7.1587 6.2097 6 7.9761 6L12 6");
}

.muqgqpvpd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 17.5C19 18.3284 18.3284 19 17.5 19C16.6716 19 16 18.3284 16 17.5C16 16.6716 16.6716 16 17.5 16C18.3284 16 19 16.6716 19 17.5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wcp0pn1ll {
  d: path("M19 2L19 4");
}
</style><g class="nrj6p8qat"><path class="jc2hc9psk"/><path class="muqgqpvpd"/><path clip-rule="evenodd" class="gw5653b-p"/><path class="wcp0pn1ll"/><path clip-rule="evenodd" class="hvj5-bv-q"/></g>`,
		"fallback": "keyline-icons:hard-drive-alert-duotone",
	});
}

export default Component;
