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

.zmxk7ebiy {
  d: path("M10 5L14 5C14.5523 5 15 5.4477 15 6L15 10C15 10.5523 14.5523 11 14 11L10 11C9.4477 11 9 10.5523 9 10L9 6C9 5.4477 9.4477 5 10 5ZM9 10L2 19M15 10L22 19");
}

.ztwoog59e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 4L14 4C15.1046 4 16 4.8954 16 6L16 10C16 11.1046 15.1046 12 14 12L10 12C8.8954 12 8 11.1046 8 10L8 6C8 4.8954 8.8954 4 10 4Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="ztwoog59e"/><path class="zmxk7ebiy"/></g>`,
		"fallback": "keyline-icons:vector-corner-two-tone",
	});
}

export default Component;
