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
		"content": `<style>.gbkxfufsg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h.01M3 7h.01M3 12h.01M3 17h.01M3 21h.01M7 3h.01M7 21h.01M12 3h.01M12 21h.01M17 3h.01M17 21h.01M21 3h-.01M21 7h-.01m.01 5h-.01m.01 5h-.01m.01 4h-.01");
}
</style><path class="gbkxfufsg"/>`,
		"fallback": "coolicons:square-dotted-duocolor-sharp",
	});
}

export default Component;
