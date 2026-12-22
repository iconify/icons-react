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
		"content": `<style>.cn5bu7_sq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 5v8c0 .265-.105.52-.293.707l-6 6a2.414 2.414 0 0 1-3.414 0l-6-6A1 1 0 0 1 4 13V5a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l5 5a.414.414 0 0 0 .586 0l5-5c.182-.182.398-.326.635-.424c.69-.286 1.561-.163 1.932.549c.093.18.141.379.14.582");
}

.cuyn6tgcc {
  fill: currentColor;
}

.i2m7occyn {
  d: path("M20 13c0 .265-.105.52-.293.707l-6 6a2.414 2.414 0 0 1-3.414 0l-6-6A1 1 0 0 1 4 13V5a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l5 5a.414.414 0 0 0 .586 0l5-5c.182-.182.398-.326.635-.424c.69-.286 1.561-.163 1.932.549c.093.18.141.379.14.582Zm-2-6.586l-4.293 4.293a2.414 2.414 0 0 1-3.414 0L6 6.414v6.172l5.707 5.707a.414.414 0 0 0 .586 0L18 12.586Z");
}
</style><g class="cuyn6tgcc"><path class="cn5bu7_sq"/><path class="i2m7occyn"/></g>`,
		"fallback": "coolicons:arrow-badge-down-bulk",
	});
}

export default Component;
