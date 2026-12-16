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
		"content": `<style>.j47nm8uzn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.91 19.639c1.02-1.504 1.63-3.764.865-7.145c0 0-1.72 4.822-5.178 4.662c-1.535-.77-2.93-1.92-4.546-2.475h-.093c-1.6.554-3.071 1.625-4.548 2.475c-3.458.16-5.18-4.662-5.18-4.662c-.764 3.38-.153 5.64.866 7.144c-.697.302-.986.638-1.209 1.329l.02 13.99c0 .426.465.682.814.471l5.365-3.072c.34-.202.546-.557.546-.946v-6.534c-.001-.39.206-.75.544-.944l2.284-1.315a1.08 1.08 0 0 1 1.089 0l2.283 1.315c.338.194.546.554.545.943v6.534c0 .39.209.748.546.946l5.363 3.072a.544.544 0 0 0 .816-.47l.018-13.99c-.136-.79-.581-.968-1.21-1.33z");
}

.l3qp3wgcw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.03 44.239c.6.347 1.34.347 1.94 0l16.07-9.274c.601-.347.971-.988.971-1.681v-18.56c0-.693-.37-1.334-.97-1.681l-16.07-9.282a1.94 1.94 0 0 0-1.942 0L6.96 13.042c-.6.347-.97.988-.97 1.681v18.56c0 .693.37 1.334.97 1.68l16.07 9.274");
}
</style><path class="l3qp3wgcw"/><path class="j47nm8uzn"/>`,
		"fallback": "arcticons:nodemon",
	});
}

export default Component;
