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
		"content": `<style>.jj2uermfn {
  fill: currentColor;
  d: path("M16 9L21 9C21.5523 9 22 9.4477 22 10L22 13C22 13.5523 21.5523 14 21 14L16 14C15.4477 14 15 13.5523 15 13L15 10C15 9.4477 15.4477 9 16 9Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r381e850y {
  d: path("M16 9L21 9C21.5523 9 22 9.4477 22 10L22 13C22 13.5523 21.5523 14 21 14L16 14C15.4477 14 15 13.5523 15 13L15 10C15 9.4477 15.4477 9 16 9ZM16.5 9L16.5 7C16.5 5.8954 17.3954 5 18.5 5C19.6046 5 20.5 5.8954 20.5 7L20.5 9");
}

.vpbn52o1t {
  stroke-opacity: 0.4;
  d: path("M2 5L8.5571 10.6204C8.7899 10.8199 8.7899 11.1801 8.5571 11.3796L2 17M18 19L11 19");
}
</style><g class="nrj6p8qat"><path class="vpbn52o1t"/><path class="jj2uermfn"/><path class="r381e850y"/></g>`,
		"fallback": "keyline-icons:terminal-lock-duotone",
	});
}

export default Component;
