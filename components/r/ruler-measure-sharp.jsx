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
		"content": `<style>.ufpisz51q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12h18v8H3Zm3 0v3m4-3v2m4-2v2m4-2v3M3 4v4m0-2h18m0-2v4");
}
</style><path class="ufpisz51q"/>`,
		"fallback": "coolicons:ruler-measure-sharp",
	});
}

export default Component;
