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
		"content": `<style>.a583a2bab {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 11h7c.919 0 1.517.967 1.106 1.789l-.553 1.105A2 2 0 0 1 17.763 15H6.237a2 2 0 0 1-1.789-1.106l-.553-1.105A1.236 1.236 0 0 1 5 11zm-3 4v6m6-6v6m-9 0h12m-2-10V8.828a2 2 0 0 0-.586-1.414L13 5m-2-1a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.ft5dv1b6b {
  fill: none;
}

.v1q9af12h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11a1.236 1.236 0 0 1 1.106 1.789l-.553 1.105A2 2 0 0 1 17.764 15H15v6H9v-6H6.236a2 2 0 0 1-1.789-1.106l-.553-1.105A1.236 1.236 0 0 1 5 11Z");
}
</style><g class="ft5dv1b6b"><path class="v1q9af12h"/><path class="a583a2bab"/></g>`,
		"fallback": "coolicons:lectern-duotone-round",
	});
}

export default Component;
