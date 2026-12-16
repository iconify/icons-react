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
		"content": `<style>.g91jozb2h {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.7 7.905V5.977c0-.793.64-1.433 1.434-1.433h5.649c.794 0 1.433.64 1.433 1.433V7.88M24 29.063c0-2.228 3.657-4.968 7.448-5.062v-3.688c0-1.109-1.121-2.002-2.514-2.002h-9.868c-1.393 0-2.514.893-2.514 2.002v3.688c3.791.094 7.448 2.834 7.448 5.062v8.249m12.1 6.144C32.094 42.796 25.334 42 24 37.312c-1.333 4.688-8.093 5.485-12.1 6.144z");
}

.hynykn2-e {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.638 35.946A15.85 15.85 0 0 1 8.15 23.158A15.85 15.85 0 0 1 24 7.31a15.85 15.85 0 0 1 15.849 15.85a15.85 15.85 0 0 1-6.487 12.787");
}
</style><path class="hynykn2-e"/><path class="g91jozb2h"/>`,
		"fallback": "arcticons:railway-12306",
	});
}

export default Component;
