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

.rjx8s3bmt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 10H8a1.32 1.32 0 0 1-1.212-1.838l1.692-3.95A2 2 0 0 1 10.32 3h3.362a2 2 0 0 1 1.839 1.212l1.692 3.95A1.32 1.32 0 0 1 16 10zm0 0v11m-4 0h8");
}

.waogbbb1f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 10H8a1.32 1.32 0 0 1-1.212-1.838l1.693-3.95A2 2 0 0 1 10.319 3h3.362a2 2 0 0 1 1.838 1.212l1.693 3.95A1.317 1.317 0 0 1 16 10");
}
</style><g class="ft5dv1b6b"><path class="waogbbb1f"/><path class="rjx8s3bmt"/></g>`,
		"fallback": "coolicons:floor-lamp-duotone-round",
	});
}

export default Component;
