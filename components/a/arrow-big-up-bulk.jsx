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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.f9g23aczq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 21a2 2 0 0 1-2-2v-6H5a1.25 1.25 0 0 1-.582-.14c-.712-.371-.835-1.242-.549-1.932c.098-.237.242-.453.424-.635l6-6a2.414 2.414 0 0 1 3.414 0l6 6c.182.182.326.398.424.635c.286.69.163 1.561-.549 1.932c-.18.093-.379.141-.582.14h-3v6a2 2 0 0 1-2 2Z");
}

.mhl27zhts {
  d: path("M10 21a2 2 0 0 1-2-2v-6H5a1.25 1.25 0 0 1-.582-.14c-.712-.371-.835-1.242-.549-1.932c.098-.237.242-.453.424-.635l6-6a2.414 2.414 0 0 1 3.414 0l6 6c.182.182.326.398.424.635c.286.69.163 1.561-.549 1.932c-.18.093-.379.141-.582.14h-3v6a2 2 0 0 1-2 2Zm4-2v-6a2 2 0 0 1 2-2h1.586l-5.293-5.293a.414.414 0 0 0-.586 0L6.414 11H8a2 2 0 0 1 2 2v6Z");
}
</style><g class="cuyn6tgcc"><path class="f9g23aczq"/><path class="mhl27zhts"/></g>`,
		"fallback": "coolicons:arrow-big-up-bulk",
	});
}

export default Component;
