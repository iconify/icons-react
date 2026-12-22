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
		"content": `<style>.fdujajbkr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.5 13.5l-7.833-7.833l.886-1.773a.5.5 0 0 1 .894 0l2.319 4.637a1 1 0 0 0 .753.543l5.491.785a.499.499 0 0 1 .283.848Zm-.664 6.514a.51.51 0 0 1-.73.539l-4.659-2.329a1 1 0 0 0-.894 0l-4.659 2.329a.51.51 0 0 1-.73-.539l.751-4.506a1 1 0 0 0-.279-.872l-3.929-3.929a.5.5 0 0 1 .283-.848l5.135-.734L17.6 18.6Z");
}

.ft5dv1b6b {
  fill: none;
}

.r6w2g4oiz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m11 5l.553-1.106a.5.5 0 0 1 .894 0l2.319 4.637a1 1 0 0 0 .753.543L18.5 9.5l2.51.359a.5.5 0 0 1 .283.848L19 13m-1.4 5.6l.236 1.414a.51.51 0 0 1-.73.539l-4.659-2.33a1 1 0 0 0-.894 0l-4.659 2.33a.51.51 0 0 1-.73-.54l.751-4.505a1 1 0 0 0-.279-.872l-3.929-3.929a.5.5 0 0 1 .283-.848l5.135-.734M2 3l19 19");
}
</style><g class="ft5dv1b6b"><path class="fdujajbkr"/><path class="r6w2g4oiz"/></g>`,
		"fallback": "coolicons:star-off-duotone-round",
	});
}

export default Component;
