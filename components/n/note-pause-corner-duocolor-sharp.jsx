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
		"content": `<style>.hgf7n6bvb {
  d: path("M12 20H4V4h16v7");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sdo46rbxu {
  stroke-opacity: 0.4;
  d: path("M16 15v6m4-6v6");
}
</style><g class="nrj6p8qat"><path class="sdo46rbxu"/><path class="hgf7n6bvb"/></g>`,
		"fallback": "coolicons:note-pause-corner-duocolor-sharp",
	});
}

export default Component;
