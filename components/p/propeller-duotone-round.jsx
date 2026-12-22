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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.lk847mbfo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m10.268 12.2l-.368-.29a2 2 0 0 1-.742-1.846l.636-4.578A1.72 1.72 0 0 1 11.5 4A1.503 1.503 0 0 1 13 5.5v5.968c.304.175.557.428.732.732l.435-.173a2 2 0 0 1 1.97.279l3.647 2.84c.678.529.863 1.476.433 2.221a1.5 1.5 0 0 1-2.049.549L13 14.932a2 2 0 0 1-1 .268l-.067.464a2 2 0 0 1-1.227 1.565l-4.284 1.739c-.796.323-1.71.01-2.139-.735a1.5 1.5 0 0 1 .549-2.049L10 13.2c0-.351.092-.696.268-1");
}

.rr_j-2bck {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 13.2a2 2 0 1 0 4 0a2 2 0 0 0-4 0m.268-1l-.368-.29a2 2 0 0 1-.742-1.846l.636-4.578A1.72 1.72 0 0 1 11.5 4A1.5 1.5 0 0 1 13 5.5v5.968m.732.732l.435-.173a2 2 0 0 1 1.97.28l3.647 2.84c.678.528.863 1.475.433 2.22a1.5 1.5 0 0 1-2.049.549L13 14.932m-1 .268l-.067.464a2 2 0 0 1-1.227 1.565l-4.284 1.739c-.796.323-1.71.01-2.14-.735a1.5 1.5 0 0 1 .55-2.049L10 13.2");
}
</style><g class="ft5dv1b6b"><path class="lk847mbfo"/><path class="rr_j-2bck"/></g>`,
		"fallback": "coolicons:propeller-duotone-round",
	});
}

export default Component;
