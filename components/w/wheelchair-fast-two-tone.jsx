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
		"content": `<style>.brv2y6wgl {
  stroke-opacity: 0.4;
  d: path("M16.6944 19.73C15.639 20.55 14.3386 21 13 21C9.6863 21 7 18.31 7 15C7 13.22 7.7725 11.63 9 10.53");
}

.dbhl1vbrf {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M15 4C15 5.1 14.1046 6 13 6C11.8954 6 11 5.1 11 4C11 2.9 11.8954 2 13 2C14.1046 2 15 2.9 15 4Z");
  stroke: none;
}

.n7cposbjq {
  d: path("M13 9V11M13 11V14C13 14.55 13.4477 15 14 15H17.8524C18.7061 15 19.4657 15.54 19.7435 16.35L21 20M13 11H17M3 4H8M3 8H5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="brv2y6wgl"/><path class="n7cposbjq"/><path clip-rule="evenodd" class="dbhl1vbrf"/></g>`,
		"fallback": "keyline-icons:wheelchair-fast-two-tone",
	});
}

export default Component;
