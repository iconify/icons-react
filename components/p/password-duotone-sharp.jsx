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
		"content": `<style>.zzqxqmx8u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 5v8M4 7l6 4m0-4l-6 4m13-6v8m-3-6l6 4m0-4l-6 4M3 19h18");
}
</style><path class="zzqxqmx8u"/>`,
		"fallback": "coolicons:password-duotone-sharp",
	});
}

export default Component;
