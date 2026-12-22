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
		"content": `<style>.lx4vbfbkg {
  stroke-opacity: 0.4;
  d: path("m10.268 12.2l-.368-.29a2 2 0 0 1-.742-1.846l.636-4.578A1.72 1.72 0 0 1 11.5 4A1.5 1.5 0 0 1 13 5.5v5.968m.732.732l.435-.173a2 2 0 0 1 1.97.28l3.647 2.84c.678.528.863 1.475.433 2.22a1.5 1.5 0 0 1-2.049.549L13 14.932m-1 .268l-.067.464a2 2 0 0 1-1.227 1.565l-4.284 1.739c-.796.323-1.71.01-2.14-.735a1.5 1.5 0 0 1 .55-2.049L10 13.2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o3ch-ib-z {
  d: path("M10 13.2a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="lx4vbfbkg"/><path class="o3ch-ib-z"/></g>`,
		"fallback": "coolicons:propeller-duocolor-round",
	});
}

export default Component;
