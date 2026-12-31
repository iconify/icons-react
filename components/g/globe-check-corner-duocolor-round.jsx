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

.ls81vpbke {
  d: path("M21 12q0 0 0 0a9 9 0 0 0-9-9a9 9 0 0 0-9 9a9 9 0 0 0 8.471 8.985M12 3c-2.21 0-4 4.03-4 9c0 4.567 1.511 8.34 3.471 8.922M12 3c2.21 0 4 4.03 4 9c0 .364 0 .722-.028 1.075M3 12h18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dax2p4b0u"/><path class="ls81vpbke"/></g>`,
		"fallback": "coolicons:globe-check-corner-duocolor-round",
	});
}

export default Component;
