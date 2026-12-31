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
		"content": `<style>.cdf9veber {
  d: path("m18.5 9.5l2.51.359a.5.5 0 0 1 .283.848l-3.93 3.93a1 1 0 0 0-.278.87l.75 4.507a.51.51 0 0 1-.73.539l-4.658-2.33a1 1 0 0 0-.894 0l-4.659 2.33a.51.51 0 0 1-.73-.54l.751-4.505a1 1 0 0 0-.279-.872l-3.929-3.929a.5.5 0 0 1 .283-.848l5.491-.785a1 1 0 0 0 .753-.543l2.319-4.637a.5.5 0 0 1 .894 0l2.319 4.637a1 1 0 0 0 .753.543z");
}

.i7vcv385u {
  stroke-opacity: 0.4;
  d: path("m10.25 11.75l3.5 3.5m0-3.5l-3.5 3.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="i7vcv385u"/><path class="cdf9veber"/></g>`,
		"fallback": "coolicons:star-close-duocolor-round",
	});
}

export default Component;
