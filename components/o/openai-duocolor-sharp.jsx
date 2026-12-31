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
		"content": `<style>.q5pifusvz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 9.229l5.4 3.117V17.4a3 3 0 0 1-5.803 1.068m2.803-7.854v6.236l-4.377 2.527a3 3 0 0 1-3.826-4.492m8.203-1.499L9 16.503l-4.377-2.526A3 3 0 0 1 6.6 8.417m5.4 6.354l-5.4-3.117V6.6a3 3 0 0 1 5.803-1.068M9.6 13.386V7.15l4.377-2.527a3 3 0 0 1 3.826 4.492M9.6 10.614L15 7.497l4.377 2.526a3 3 0 0 1-1.977 5.56");
}
</style><path class="q5pifusvz"/>`,
		"fallback": "coolicons:openai-duocolor-sharp",
	});
}

export default Component;
