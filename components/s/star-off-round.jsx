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
		"content": `<style>.fvq8aabsm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m11 5l.553-1.106a.5.5 0 0 1 .894 0l2.319 4.637a1 1 0 0 0 .753.543L18.5 9.5l2.51.359a.5.5 0 0 1 .283.848L19 13m-1.4 5.6l.236 1.414a.51.51 0 0 1-.73.539l-4.659-2.33a1 1 0 0 0-.894 0l-4.659 2.33a.51.51 0 0 1-.73-.54l.751-4.505a1 1 0 0 0-.279-.872l-3.929-3.929a.5.5 0 0 1 .283-.848l5.135-.734M2 3l19 19");
}
</style><path class="fvq8aabsm"/>`,
		"fallback": "coolicons:star-off-round",
	});
}

export default Component;
