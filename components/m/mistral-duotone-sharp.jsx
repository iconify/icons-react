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
		"content": `<style>.v-nnktbxd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5.9 12h12.2M5.9 15h1m4.6 0h1m4.6 0h1m-15 3h6.6m4.6 0h6.6M5.9 6h1m10.2 0h1M5.9 9h3.8m4.6 0h3.8");
}
</style><path class="v-nnktbxd"/>`,
		"fallback": "coolicons:mistral-duotone-sharp",
	});
}

export default Component;
