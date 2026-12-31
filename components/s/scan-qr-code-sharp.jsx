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
		"content": `<style>.y3iwykbos {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4M6 6h4v4H6Zm8 0h4v4h-4Zm-8 8h4v4H6Zm8 0h.01M17 17h.01");
}
</style><path class="y3iwykbos"/>`,
		"fallback": "coolicons:scan-qr-code-sharp",
	});
}

export default Component;
