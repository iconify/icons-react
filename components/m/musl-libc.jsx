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
		"content": `<style>.djdc_-ddk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.227 43.33s-2.316 1.977-3.056.203s-1.037-5.957-1.037-5.957c.182-15.65 10.45-4.669 8.898-2.433z");
}

.h39k7vboa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.427 43.1s-2.373 2.538-3.511.157s-1.866-7.881-1.866-7.881c-.749-20.59 13.51-5.593 11.51-2.747l-6.13 10.47z");
}

.jma4khbpp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.727 42.74s-2.388 3.398-4.145.08c-1.758-3.32-3.346-10.84-3.346-10.84c-2.234-28.17 18.33-6.979 15.64-3.204l-8.152 13.96z");
}

.t-j6febmn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.327 41.99s-2.426 5.12-5.235.03s-3.64-16.53-3.64-16.53c-4.207-42.87 25.19-10.17 21.12-4.504l-12.25 21z");
}

.tuk2nebbj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.137 42.22s-2.452 4.582-4.903.062s-3.592-14.71-3.592-14.71c-3.435-38.19 23.1-9.234 19.47-4.157z");
}

.unknxfeza {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.577 42.91s-2.414 2.967-3.825.138s-3.21-9.308-3.21-9.308c-1.301-24.27 16.52-6.358 14.18-3.046z");
}

.x7xjc2b3e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.937 42.47s-2.463 3.999-4.531.093c-2.07-3.906-3.494-12.75-3.494-12.75c-2.63-33.15 20.78-8.211 17.62-3.769z");
}
</style><path class="djdc_-ddk"/><path class="h39k7vboa"/><path class="unknxfeza"/><path class="jma4khbpp"/><path class="x7xjc2b3e"/><path class="tuk2nebbj"/><path class="t-j6febmn"/>`,
		"fallback": "arcticons:musl-libc",
	});
}

export default Component;
