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
		"content": `<style>.a9sar1i3h {
  stroke-opacity: 0.4;
  d: path("m18 3l3 5h-1l1 7h-6l1-7h-1zm0 12v6");
}

.fn7uboyfs {
  d: path("m3 21l7-14m3 14L6 7M3 21h18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a9sar1i3h"/><path class="fn7uboyfs"/></g>`,
		"fallback": "coolicons:tent-tree-duocolor-sharp",
	});
}

export default Component;
