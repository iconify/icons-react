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

.n3ngzhbqh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 16a8.944 8.944 0 1 1 0-8m-4 0h4V4m-10 8V9c0-.427.476-.682.832-.445l4.336 2.89a.667.667 0 0 1 0 1.11l-4.336 2.89A.535.535 0 0 1 10 15z");
}

.yk34snb1u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10 9a.536.536 0 0 1 .832-.445l4.336 2.89a.67.67 0 0 1 0 1.11l-4.336 2.89A.534.534 0 0 1 10 15Z");
}
</style><g class="ft5dv1b6b"><path class="yk34snb1u"/><path class="n3ngzhbqh"/></g>`,
		"fallback": "coolicons:autoplay-duotone-round",
	});
}

export default Component;
