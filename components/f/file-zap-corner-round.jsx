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
		"content": `<style>.sk96prb5w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h3.537M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m0 6l-3 3h4l-3 3");
}
</style><path class="sk96prb5w"/>`,
		"fallback": "coolicons:file-zap-corner-round",
	});
}

export default Component;
