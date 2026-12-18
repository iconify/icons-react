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
		"content": `<style>.g8ulguuui {
  d: path("M6 16V18M18 16V18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v59hi0boj {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M4 5L20 5C21.6569 5 23 6.3431 23 8L23 14C23 15.6569 21.6569 17 20 17L4 17C2.3431 17 1 15.6569 1 14L1 8C1 6.3431 2.3431 5 4 5ZM6 10C5.4477 10 5 10.4477 5 11C5 11.5523 5.4477 12 6 12L11 12C11.5523 12 12 11.5523 12 11C12 10.4477 11.5523 10 11 10ZM17 10C16.4477 10 16 10.4477 16 11C16 11.5523 16.4477 12 17 12C17.5523 12 18 11.5523 18 11C18 10.4477 17.5523 10 17 10Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="v59hi0boj"/><path class="g8ulguuui"/></g>`,
		"fallback": "keyline-icons:set-top-box-fill",
	});
}

export default Component;
