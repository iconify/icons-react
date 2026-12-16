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
		"content": `<style>.c7yj_10de {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.133 22.676a4.401 3.87 74.214 0 1-2.747 5.14a4.401 3.87 74.214 0 1-4.803-3.418a4.401 3.87 74.214 0 1 2.747-5.14a4.401 3.87 74.214 0 1 4.803 3.418");
}

.cbr7daczc {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.053 17.765c1.77 1.888 3.674 3.841 6.43 3.473m-6.128 5.503c.31 1.328-.814 1.585-1.407 1.93c.356.694.89 1.335 1.58 1.64c.536 1.458 1.336 2.285 2.185 3.987c1.008.668 4.206-1.206 5.3-1.707c.356.231.689.57 1.001.976m-7.519-1.946l.814-.295m-4.415-6.327a5.2 5.2 0 0 0 1.636.405m-2.653.062c-5.3-3.361-2.779-8.49.357-10.381m-1.072.476c-.382-1.48.165-3.354 2.104-3.775c.172-.477.412-.769.862-1.001c.46-.238 1.244-.65 1.917-.666m8.55-2.411c2.05-.358 3.86-.086 5.185 1.7m-3.93 18.261c.778 2.358.655 5.1-.397 7.066c2.018-1.874 2.638-4.015 2.58-6.788m6.615-15.705c.817 1.043 1.298 2.277 1.286 3.557c1.986 3.004 2.27 6.306 1.429 9.647c.7 2.046 2.89 2.72 3.612 1.628M29.764 8.308c1.706.758 3.734 2.632 4.038 3.899M31.635 23.55c.01 3.846.145 6.08-1.179 9.264c-2.207 5.31-6.044 3.743-7.13 8.225c-.35-4.9 5.186-4.257 5.393-11.936");
}

.i01za3bhb {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.305 23.48a2.449 2.68 0 0 1-2.449 2.681a2.449 2.68 0 0 1-2.449-2.68a2.449 2.68 0 0 1 2.45-2.681a2.449 2.68 0 0 1 2.448 2.68m-8.73-15.648c.595-.172 1.31.202 1.74.645c1.686 1.733 2.987 4.213 3.285 6.54c.048.373-.01.942-.365 1.067l-3.172 1.123C21 14.488 18.631 8.368 16.814 9.768c-.157-.493-.049-.834.365-.954zm.927 7.354l3.733-1.235m-.253 2.386l.955 2.779m-3.067-2.077l1.151 2.835m-9.761-3.313c-.785 2.293-.878 5.161.858 7.712m2.51-6.196c1.154 1.401 2.33 3.025 3.902 3.48");
}

.lpe8d6d-g {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.394 36.787c1.443 1.64 3.063 3.857 2.834 5.61m-6.073-8.217q-.783.423-1.456.853m-19.147-8.205c.13 1.247.401 2.475.94 3.544l.476 2.442c-.159 2.035-2.507 2.557-3.34 1.123m.533 8.393c.377-3.834 1.72-6.286 4.07-9.336m.001 9.504c.207-1.03.594-2.012.056-2.217c2.634-.447 5.465-3.344 7.903-3.839m-5.401 1.133c.338.102.938-.166 1.292-.696c.306.317.742.47 1.459-.071l1.38-1.04c.766-.821.286-1.721-.04-2.581m-5.558 3.57c.204.162.456.2.715.162m-2.536 1.649c1.007-.497 1.864-1.498 1.46-2.779");
}

.sd-l6eb0u {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.678 27.312c.304 1.63 1.247 3.587 1.588 5.041c1.115 4.752-1.887 7.598-3.81 5.995c1.609 1.77 5.363-1.322 5.557-6.193m3.017-2.66c1.108 2.837.824 6.485-1.032 9.25");
}

.wxkc7kbcl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}
</style><path class="wxkc7kbcl"/><path class="c7yj_10de"/><path class="i01za3bhb"/><path class="cbr7daczc"/><path class="sd-l6eb0u"/><path class="lpe8d6d-g"/>`,
		"fallback": "arcticons:my-little-pomodoro",
	});
}

export default Component;
