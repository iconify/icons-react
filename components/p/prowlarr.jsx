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
		"content": `<style>.b7197926w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8 29h9.654m10.692 0H38m-15 .5V28m12.5 7.5h-4m2-1.5v-3m0 0l-1 1m1-1l1 1m-15-8c-1.443-2.5-5-2-5 1c0 1.429 1.5 2.5 1.5 2.5M26.5 24c1.443-2.5 5-2 5 1c0 1.429-1.5 2.5-1.5 2.5M13 29c-1.067-1.067-1.25-2.2-.5-3.5M33 29c1.067-1.067 1.25-2.2.5-3.5M28.562 11C23.904 9.563 23 8.976 22.5 5.608m3 0c0 2.472 3.87 3.19 5.858 3.74c2.82.755 3.321 3.89 3.142 6.065");
}

.din-2z5ht {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9 29c0-1.12 1.074-4.368 3.982-7.068M15.5 20c1.998-1.252 4.556-2 7.5-2c3.548 0 5.32.323 7.5 2m2.517 1.932C36.674 24.746 37 27.747 37 29");
}

.eeailjbbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.612 5.57c9.866.864 17.302 9.343 16.87 19.237S33.903 42.5 24 42.5S5.95 34.701 5.518 24.807S12.522 6.434 22.388 5.57m20.003 17.423L38.001 29M38 29v7.093M8 29v4.287");
}

.l7-fsd3kg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.953 25.5s-3.978.97-3.3 3.5c.955 3.563 5.347.5 5.347.5m2.047-4s3.978.97 3.3 3.5c-.955 3.563-5.347.5-5.347.5m-10.018-7.568A2 2 0 1 1 15.5 20m17.518 1.932A2 2 0 1 0 30.5 20");
}

.m_9xhgboj {
  fill: currentColor;
  d: path("M18 25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m11.5 0a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0");
}

.o256mv6lu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.293 24.496c-1.092-4.076-3.658-7.193-6.793-9.083m-3-1.424c-5.016-1.653-10.567-.448-13.5 4.82M36 20.5c2.575 2.997 2.97 4.545 2.5 5.5c-.878-1.232-1.686-2.367-2.5-3m-16-1.5s1.946-1 3-1s3 1 3 1M21.5 23s.973-.5 1.5-.5s1.5.5 1.5.5M23 25.5s1.2-1 2-.5c.43 1.602-2 3-2 3s-2.43-1.398-2-3c.8-.5 2 .5 2 .5");
}

.s0gqswssu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.562 11c3.173.774 3.438 1.895 2.938 2.989m-9.595.834c2.321-.068 5.327.735 7.503 2.998m-2.493-4.484c1.515.836 2.66 1.708 3.345 2.883M22.5 5.5a1.5 1.5 0 0 1 3 0m.554 1.704l-2.16 1.756m5.156-.247l-.701 2.221m3.203 1.662l2.414-.957M19.5 30.716c-.25 1.167.066 1.2 1 2.034m5.955-2.031c.25 1.167-.066 1.197-1 2.03M12.982 21.932L15.5 20m15 0l2.518 1.932");
}

.xm9uzjeuh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.5 24c0 11.874-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24");
}
</style><path class="xm9uzjeuh"/><path class="eeailjbbs"/><path class="din-2z5ht"/><path class="o256mv6lu"/><path class="l7-fsd3kg"/><path class="m_9xhgboj"/><path class="b7197926w"/><path class="s0gqswssu"/>`,
		"fallback": "arcticons:prowlarr",
	});
}

export default Component;
