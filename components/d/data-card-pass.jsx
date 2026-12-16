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
		"content": `<style>.drdcubbsh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.042 25.774c-.39.39-.944.47-1.237.177s-.214-.847.176-1.238c.39-.39.945-.47 1.238-.176c.293.293.214.847-.177 1.237m-3.021 1.623c-.39.39-.944.47-1.237.177s-.214-.847.176-1.238c.39-.39.945-.47 1.238-.176c.293.292.214.846-.177 1.237m2.333 1.323c-.39.39-.944.47-1.237.177s-.214-.847.176-1.238c.39-.39.945-.47 1.238-.176c.293.292.214.846-.177 1.237");
}

.ihvqhub0d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24 2.5l18.62 10.75v21.5L24 45.5L5.38 34.75v-21.5z");
}

.m--5-ob-z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.4 30.471V18.407l-7-4.041v3.704");
}

.nph4zq66r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m26.401 21.89l5 2.886v-10.42l-6.046-3.49v5.209m5.636 14.622l3.129 1.806v2l-3.129-1.806z");
}

.qfnkdpbml {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m20.4 24.599l6 3.464V16.679l-6.605-3.814v5.193");
}

.x7qkjgyyg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m14.441 20.981l2.459 1.42v17.268L6.88 33.884V16.616l2.458 1.419m3.805 17.732l-2.505-1.446m2.505-14.089l-2.505-1.446m7.512 5.742v2.28m0 1.14v2.278m11.334-16.977l.75-5.418l10.886 6.284l-1.75 12.638l-3.75 3.5v6.75l-10.885-6.285V27.1m6.665-7.89l8.347 4.82M38.42 35.386l1.4-.808");
}
</style><path class="drdcubbsh"/><path class="ihvqhub0d"/><path class="x7qkjgyyg"/><path class="m--5-ob-z"/><path class="qfnkdpbml"/><path class="nph4zq66r"/>`,
		"fallback": "arcticons:data-card-pass",
	});
}

export default Component;
