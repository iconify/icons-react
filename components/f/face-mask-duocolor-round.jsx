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
		"content": `<style>.gnl9kbpxi {
  d: path("m15 16.5l-1.048 1.222a2.57 2.57 0 0 1-3.904 0l-3.085-3.599A4 4 0 0 1 6 11.52V7.442a2 2 0 0 1 1.368-1.898l4-1.333a2 2 0 0 1 1.264 0l4 1.333A2 2 0 0 1 18 7.442v4.078a4 4 0 0 1-.963 2.603zM9 9h6m-5 4h4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o-9wgabfn {
  stroke-opacity: 0.4;
  d: path("M6 7H5c-1.1 0-2 .9-2 2v1c0 1.1.9 2 2 2h1m12-5h1c1.1 0 2 .9 2 2v1c0 1.1-.9 2-2 2h-1");
}
</style><g class="nrj6p8qat"><path class="o-9wgabfn"/><path class="gnl9kbpxi"/></g>`,
		"fallback": "coolicons:face-mask-duocolor-round",
	});
}

export default Component;
