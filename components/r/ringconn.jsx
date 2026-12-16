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
		"content": `<style>.g6wviu76n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 43.5c-9.929 0-18.004-8.077-18.004-18.005c0-1.349.15-2.684.444-3.965a3.338 3.338 0 0 1 6.504 1.496a11 11 0 0 0-.275 2.469c0 6.248 5.083 11.332 11.33 11.332s11.332-5.084 11.332-11.332c0-.858-.09-1.666-.275-2.469a3.338 3.338 0 0 1 6.504-1.496c.294 1.281.444 2.616.444 3.965C42.004 35.423 33.927 43.5 24 43.5M13.108 16.032a3.338 3.338 0 0 1-2.488-5.559A17.95 17.95 0 0 1 24 4.5a18 18 0 0 1 13.388 5.967a3.34 3.34 0 0 1-.256 4.713a3.34 3.34 0 0 1-4.713-.255c-2.137-2.384-5.207-3.752-8.42-3.752s-6.275 1.365-8.4 3.745a3.33 3.33 0 0 1-2.49 1.114");
}
</style><path class="g6wviu76n"/>`,
		"fallback": "arcticons:ringconn",
	});
}

export default Component;
