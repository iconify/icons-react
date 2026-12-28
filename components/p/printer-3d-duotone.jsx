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
		"content": `<style>.fywt03itq {
  d: path("M8 14L16 14");
}

.j_jrbmb0h {
  fill: currentColor;
  d: path("M7 2.5C7 1.6716 7.6716 1 8.5 1L15.5 1C16.3284 1 17 1.6716 17 2.5L17 6.7929C17 7.1907 16.842 7.5722 16.5607 7.8536L13.8536 10.5607C13.5722 10.842 13.1907 11 12.7929 11L11.2071 11C10.8093 11 10.4278 10.842 10.1464 10.5607L7.4393 7.8536C7.158 7.5722 7 7.1907 7 6.7929Z");
  stroke: none;
}

.l6w_400tq {
  stroke-opacity: 0.4;
  d: path("M2 4L8 4M16 4L22 4M6 18L18 18M4 22L20 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="l6w_400tq"/><path class="j_jrbmb0h"/><path class="fywt03itq"/></g>`,
		"fallback": "keyline-icons:printer-3d-duotone",
	});
}

export default Component;
