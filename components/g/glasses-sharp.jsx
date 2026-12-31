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
		"content": `<style>.cducgr-_z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 15a4 4 0 1 0 8 0a4 4 0 0 0-8 0m10 0a4 4 0 1 0 8 0a4 4 0 0 0-8 0m-9.916-.817L5 5h3m12.916 9.183L19 5h-3m-5 10h2");
}
</style><path class="cducgr-_z"/>`,
		"fallback": "coolicons:glasses-sharp",
	});
}

export default Component;
