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
		"content": `<style>.hko31rbyv {
  stroke-opacity: 0.4;
  d: path("M2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ruriaz16c {
  fill: currentColor;
  d: path("M9 4L13 4C14.1046 4 15 4.8954 15 6L15 10C15 11.1046 14.1046 12 13 12L9 12C7.8954 12 7 11.1046 7 10L7 6C7 4.8954 7.8954 4 9 4ZM18.9605 15.241L22.1323 16.297C22.6867 16.4817 22.9816 16.9783 22.9988 17.4542C23.0159 17.9301 22.7575 18.4469 22.2176 18.6708L19.7694 19.6865L18.5578 22.2701C18.3138 22.7908 17.7969 23.0282 17.3265 22.9976C16.8561 22.9669 16.3744 22.6645 16.1998 22.1164L14.1802 15.7726C14.0233 15.28 14.1856 14.7935 14.4978 14.4855C14.8099 14.1775 15.2984 14.0216 15.789 14.1851L18.9605 15.241Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="hko31rbyv"/><path class="ruriaz16c"/></g>`,
		"fallback": "keyline-icons:vector-point-cursor-duotone",
	});
}

export default Component;
