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
		"content": `<style>.bxtbqs32s {
  d: path("M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5M14 5L19 5C20.6569 5 22 6.3431 22 8L22 19C22 20.6569 20.6569 22 19 22L8 22C6.3431 22 5 20.6569 5 19L5 11");
}

.n0m80gb9k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 5C13 4.4477 13.4477 4 14 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 11C4 10.4477 4.4477 10 5 10L8.6 10C11.0301 10 13 8.0301 13 5.6L13 5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xylj3gndt {
  fill: currentColor;
  d: path("M11 11.27C11 10.67 11.6106 10.3 12.0813 10.62L15.8339 13.17C16.0554 13.32 16.0554 13.68 15.8339 13.83L12.0813 16.38C11.6106 16.7 11 16.33 11 15.73L11 11.27Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="n0m80gb9k"/><path class="bxtbqs32s"/><path class="xylj3gndt"/></g>`,
		"fallback": "keyline-icons:audio-to-video-two-tone",
	});
}

export default Component;
