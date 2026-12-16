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
		"content": `<style>.bqrt92xtd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.944 29.944c.9 1.171 2.027 1.607 3.596 1.607h3.171a3.66 3.66 0 0 0 3.658-3.658v-.015a3.66 3.66 0 0 0-3.658-3.658h-3.394a3.66 3.66 0 0 1-3.662-3.662a3.67 3.67 0 0 1 3.67-3.67h3.159c1.569 0 2.697.437 3.596 1.607");
}

.qe2fhxbvq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.004 44.494a3.16 3.16 0 0 1-1.575-.42l-5.015-2.97m1.829-24.31v17.12c0 2.978-1.624 4.69-4.448 4.69c-.869 0-1.553 0-3.463-.94l-3.941-2.272a3.18 3.18 0 0 1-1.575-2.74v-17.33c0-1.129.602-2.182 1.575-2.738l15.04-8.675c.951-.538 2.215-.538 3.158 0l15.02 8.678a3.17 3.17 0 0 1 1.575 2.737v17.33a3.18 3.18 0 0 1-1.575 2.737l-15.02 8.675a3.16 3.16 0 0 1-1.583.421");
}
</style><path class="qe2fhxbvq"/><path class="bqrt92xtd"/>`,
		"fallback": "arcticons:nodejs",
	});
}

export default Component;
