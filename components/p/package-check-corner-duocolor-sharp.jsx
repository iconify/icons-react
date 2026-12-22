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
		"content": `<style>.dax2p4b0u {
  stroke-opacity: 0.4;
  d: path("m15 18l2 2l4-4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y3e2fdb7r {
  d: path("M4 8v12h7.127M20 12V8M4 8l2-4h12l2 4M4 8h16");
}
</style><g class="nrj6p8qat"><path class="dax2p4b0u"/><path class="y3e2fdb7r"/></g>`,
		"fallback": "coolicons:package-check-corner-duocolor-sharp",
	});
}

export default Component;
