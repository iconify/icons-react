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
		"content": `<style>.e54x5p4fq {
  stroke-opacity: 0.4;
  d: path("M9 12h6m-3-3v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zn47mkqou {
  d: path("M10.5 3.5L11 3a1.414 1.414 0 0 1 2 0l.5.5m2.864 2.864l1.272 1.272M20.5 10.5l.5.5a1.414 1.414 0 0 1 0 2l-.5.5m-2.864 2.864l-1.272 1.272M13.5 20.5l-.5.5a1.414 1.414 0 0 1-2 0l-.5-.5m-2.864-2.864l-1.272-1.272M3.5 13.5L3 13a1.414 1.414 0 0 1 0-2l.5-.5m2.864-2.864l1.272-1.272");
}
</style><g class="nrj6p8qat"><path class="e54x5p4fq"/><path class="zn47mkqou"/></g>`,
		"fallback": "coolicons:diamond-dashed-plus-duocolor",
	});
}

export default Component;
