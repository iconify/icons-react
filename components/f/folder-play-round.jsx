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
		"content": `<style>.mzxtw5bso {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 6h5a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5zm-.504 4.132l3.5 2a1 1 0 0 1 0 1.736l-3.5 2A1 1 0 0 1 10 15v-4a1 1 0 0 1 1.496-.868");
}
</style><path class="mzxtw5bso"/>`,
		"fallback": "coolicons:folder-play-round",
	});
}

export default Component;
