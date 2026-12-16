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
		"content": `<style>.c9f3q4cat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.5 32.25V21.875H33V32.25");
}

.chk6b9zgx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.25 32.25v-13c0-1.939 1.561-3.5 3.5-3.5H28c1.939 0 3.5 1.561 3.5 3.5v13h12m-16.625-16.5H43.5m-12 4.125h12");
}

.d9ye_sbyz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m26.875 17.75l3 1v8.5h-3zm-4.625 2.5h4.625m3 0H31.5m-6.438 0v12m-2.812-4.5h2.813m3.712-8h-.8m-2.913-1.5h-1m5.063 11.5h-1.5m2.25 2h-3m-15.792-1.5v-8.667a2.33 2.33 0 0 1 2.333-2.333h1.5a2.33 2.33 0 0 1 2.334 2.333v8.667h5");
}

.j1_tbbbpp {
  width: 2.25px;
  height: 4.5px;
  x: 39.5px;
  y: 22.875px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 0.5px;
  ry: 0.5px;
}

.jl5z2lb1q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m14.167 20.583l2 .667v5.666h-2zm-3.084 1.667h3.083m2 0h6.084m-9.292 0v8m-1.875-3h1.875m0-6.133h-.566m3.275 7.466h-1M4.5 28.5v-5.515c0-.823.662-1.485 1.485-1.485h.954c.823 0 1.485.662 1.485 1.485V28.5h2.66");
}

.jwopcobca {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.25 23.375h2v3.5h-2z");
}

.q1-vapzas {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m6.462 22.549l1.173.424v3.406H6.462zm-1.962.86h1.962m1.273 0h3.348M4.5 26.591h.893m1.924 1.048H6.78m9.387 2.278h-2m4.583.333v-6.5H21v6.5m-6.083-11h7.333M6.94 21.5h4.145");
}
</style><path class="chk6b9zgx"/><path class="c9f3q4cat"/><path class="jwopcobca"/><rect class="j1_tbbbpp"/><path class="d9ye_sbyz"/><path class="jl5z2lb1q"/><path class="q1-vapzas"/>`,
		"fallback": "arcticons:hankyu",
	});
}

export default Component;
