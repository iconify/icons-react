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
		"content": `<style>.k1lg3pbru {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m18.5 9.5l2.51.359a.5.5 0 0 1 .283.848l-3.93 3.93a1 1 0 0 0-.278.87l.75 4.507a.51.51 0 0 1-.73.539l-4.658-2.33a1 1 0 0 0-.894 0l-4.659 2.33a.51.51 0 0 1-.73-.54l.751-4.505a1 1 0 0 0-.279-.872l-3.929-3.929a.5.5 0 0 1 .283-.848l5.491-.785a1 1 0 0 0 .753-.543l2.319-4.637a.5.5 0 0 1 .894 0l2.319 4.637a1 1 0 0 0 .753.543zm-8.25 2.25l3.5 3.5m0-3.5l-3.5 3.5");
}
</style><path class="k1lg3pbru"/>`,
		"fallback": "coolicons:star-close-round",
	});
}

export default Component;
