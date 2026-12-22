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
		"content": `<style>.h2da_vb2o {
  d: path("M12 20H3V4h7l2 2h9v5");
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
</style><g class="nrj6p8qat"><path class="sdo46rbxu"/><path class="h2da_vb2o"/></g>`,
		"fallback": "coolicons:folder-pause-corner-duocolor-sharp",
	});
}

export default Component;
