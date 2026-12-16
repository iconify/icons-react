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
		"content": `<style>.d152y8ayh {
  stroke-opacity: 0.4;
  d: path("M2 18C2 14 4.5 10 8 10M14 10C18 10 22 8 22 4");
}

.mvd0ddb6b {
  d: path("M19 14L19 20M16 17L22 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qjeurxbkt {
  fill: currentColor;
  d: path("M9 6L13 6C14.1046 6 15 6.8954 15 8L15 12C15 13.1046 14.1046 14 13 14L9 14C7.8954 14 7 13.1046 7 12L7 8C7 6.8954 7.8954 6 9 6Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="d152y8ayh"/><path class="qjeurxbkt"/><path class="mvd0ddb6b"/></g>`,
		"fallback": "keyline-icons:vector-point-plus-duotone",
	});
}

export default Component;
