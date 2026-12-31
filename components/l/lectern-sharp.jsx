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
		"content": `<style>.egj5f4kil {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 11h18l-2 4H5zm6 4v6m6-6v6m-9 0h12m-2-10V8l-3-3m-2-1a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="egj5f4kil"/>`,
		"fallback": "coolicons:lectern-sharp",
	});
}

export default Component;
