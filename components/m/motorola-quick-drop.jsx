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
		"content": `<style>.ctd02cbrp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.056 43.1V21.225c0-2.05 1.65-3.7 3.7-3.7h12.49c2.05 0 3.7 1.65 3.7 3.7V43.1M40.17 13.093a19.6 19.6 0 0 0-2.381-2.886m5.315 9.859a19.3 19.3 0 0 0-1.136-3.66m1.136 11.52c.26-1.27.396-2.584.396-3.93m-3.33 10.903a19.5 19.5 0 0 0 1.798-3.313m-7.065 8.58a19.6 19.6 0 0 0 2.886-2.381");
}

.wa2-x_bln {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.59 41.96c-.852.36-1.73.666-2.646.907m8.564-16.15c.184-.898.28-1.827.28-2.78m-2.354 7.71c.495-.733.922-1.517 1.271-2.342m-4.995 6.067a14 14 0 0 0 2.04-1.684m-4.38 2.952c-.14.056-.279.12-.427.167M13.097 7.826a19.5 19.5 0 0 1 3.313-1.798m-8.58 7.065a19.6 19.6 0 0 1 2.381-2.886m-5.315 9.859c.26-1.27.643-2.494 1.136-3.66m-1.136 11.52a19.6 19.6 0 0 1-.396-3.93m3.33 10.903a19.5 19.5 0 0 1-1.798-3.313m11.81-19.988c-.536.268-1.054.574-1.554.907m-3.722 3.724a14 14 0 0 1 1.684-2.041");
}

.zdwg6682p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.734 4.9v18.175c0 2.05-1.65 3.7-3.7 3.7h-5.088m-1.85 0h-5.551c-2.05 0-3.7-1.65-3.7-3.7v-3.7m0-1.85V4.9");
}
</style><path class="zdwg6682p"/><path class="ctd02cbrp"/><path class="wa2-x_bln"/>`,
		"fallback": "arcticons:motorola-quick-drop",
	});
}

export default Component;
