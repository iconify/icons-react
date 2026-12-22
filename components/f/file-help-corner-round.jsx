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
		"content": `<style>.mmr04_bas {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h4.293M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4m-3 7a2 2 0 1 1 2 2m0 3h.01");
}
</style><path class="mmr04_bas"/>`,
		"fallback": "coolicons:file-help-corner-round",
	});
}

export default Component;
