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
		"content": `<style>.ce02ksbxg {
  cx: 26.098px;
  cy: 24.266px;
  r: 0.75px;
  fill: currentColor;
}

.es88lmqmj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.308 24.155v5.054c0 .399.323.722.722.722h.217m-9.378-3.967v5.776m.001-3.393a1.444 1.444 0 1 0 2.888 0v-.94a1.444 1.444 0 0 0-2.888 0m12.15-3.217v5.055c0 .399.323.722.722.722h.217m-2.463-9.849a1.444 1.444 0 0 1-2.699-.715v-.94a1.444 1.444 0 0 1 2.888 0v.47h-2.888m-2.699 7.102v3.827M27.116 19.4v1.444");
}

.k-y8v4y1c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.02 11.337c-1.102 1.7-8.823-2.035-10.875.971c-1.825 2.673 4.248 7.083 4.299 9.322c.038 1.715-6.766 6.456-4.93 9.127c1.927 2.803 7.455.26 10.195 2.427c2.316 1.832.358 10.305 4.187 10.797c3.612.465 3.59-7.89 6.397-8.855c4.404-1.514 8.534 5.261 11.805 2.874c2.171-1.585-.325-5.99.573-8.044c.899-2.054 4.06-2.312 4.128-4.297c.089-2.56-4.534-3.366-4.93-5.897c-.54-3.461 6.04-7.511 3.96-9.735c-2.397-2.562-5.63 2.274-8.187.654c-1.867-1.183-.05-6.02-3.563-6.48c-3.512-.46-2.569 3.67-4.563 3.98c-2.944.46-4.439-5.714-7.861-3.818s.58 5.098-.635 6.974");
}

.y8rdy5b0h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.885 13.846v6.633m-2.915 8.528c.38.494.856.679 1.52.679h.917c.853 0 1.545-.693 1.545-1.546v-.007c0-.854-.692-1.546-1.545-1.546h-1.012a1.547 1.547 0 0 1-1.548-1.547c0-.856.695-1.55 1.551-1.55h.912c.663 0 1.14.184 1.52.678m3.449-10.322v6.633m-4.394-3.329h4.394m1.949-.133V19.4a1.444 1.444 0 0 0 2.888 0v-2.383");
}
</style><path class="y8rdy5b0h"/><circle class="ce02ksbxg"/><path class="es88lmqmj"/><path class="k-y8v4y1c"/>`,
		"fallback": "arcticons:hue-spill",
	});
}

export default Component;
