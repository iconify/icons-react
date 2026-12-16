import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ga29v4b6a {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.127 19.073c-3.815 3.95-7.291 7.213-11.445 12.18c-3.36 4.019-1.585 9.68 7.07 9.68h12.044c6.247 0 10.392-5.89 6.987-11.041c-2.083-3.15-8.07-5.028-11.049-2.35c-4.489 4.033 1.247 10.614 4.585 5.861");
}

.potoz7b3r {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.65 12.307c7.163-4.929 16.917.704 27.03-5.24m6.82 8.003c-3.906 2.497-7.728 3.824-11.603 3.85l-13.2.087c-4.543.03-9.234.596-14.197 2.866");
}
</style><path class="potoz7b3r"/><path class="ga29v4b6a"/>`,
		"fallback": "arcticons:mcloud",
	});
}

export default Component;
