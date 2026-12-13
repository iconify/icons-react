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
		"content": `<style>.nh-sogb_l {
  fill: currentColor;
  d: path("M19 12q0-1.575-.2-2.775t-.475-2.075L5 9.825v4.35l13.325 2.675q.275-.875.475-2.075T19 12m2 0q0 1.325-.162 2.65t-.538 2.6q-.25.85-1.012 1.263t-1.638.237L4.6 16.15q-.7-.125-1.15-.687T3 14.175v-4.35q0-.725.45-1.287T4.6 7.85l13.05-2.6q.875-.175 1.625.25T20.3 6.75q.35 1.25.525 2.563T21 12M5 9.825v4.35z");
}
</style><path class="nh-sogb_l"/>`,
		"fallback": "material-symbols:beam-mid-outline-rounded",
	});
}

export default Component;
