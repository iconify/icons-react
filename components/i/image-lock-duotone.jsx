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
		"content": `<style>.cxxd916pg {
  stroke-opacity: 0.4;
  d: path("M10 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 4.3431 4.3431 3 6 3L18 3C19.6569 3 21 4.3431 21 6L21 9M3 18L7.9393 13.0607C8.5251 12.4749 9.4749 12.4749 10.0607 13.0607L10.8667 13.8667");
}

.jx51kimxj {
  d: path("M15.5 16L15.5 14C15.5 12.8954 16.3954 12 17.5 12C18.6046 12 19.5 12.8954 19.5 14L19.5 16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x9_528bpx {
  fill: currentColor;
  d: path("M13 17C13 15.8954 13.8954 15 15 15L20 15C21.1046 15 22 15.8954 22 17L22 20C22 21.1046 21.1046 22 20 22L15 22C13.8954 22 13 21.1046 13 20L13 17Z");
  stroke: none;
}

.zx65-rfxc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 6C8.8284 6 9.5 6.6716 9.5 7.5C9.5 8.3284 8.8284 9 8 9C7.1716 9 6.5 8.3284 6.5 7.5C6.5 6.6716 7.1716 6 8 6Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="cxxd916pg"/><path class="zx65-rfxc"/><path class="x9_528bpx"/><path class="jx51kimxj"/></g>`,
		"fallback": "keyline-icons:image-lock-duotone",
	});
}

export default Component;
