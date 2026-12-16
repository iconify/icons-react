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
		"content": `<style>.nny8riw1c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.946 29.057v6.668a1.847 1.847 0 1 0 3.693 0v-6.668m0 6.668v1.847m3.171-6.668a1.847 1.847 0 1 1 3.693 0v4.821a1.847 1.847 0 1 1-3.693 0m0 1.847V25.586M22.153 11.29a1.847 1.847 0 1 1 3.694 0v4.821a1.847 1.847 0 1 1-3.694 0zm14.215 24.435a1.847 1.847 0 1 1-3.693 0v-4.821a1.847 1.847 0 1 1 3.693 0v1.805h-3.693");
}

.o54xpsb2y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.78 24.262a3.87 3.87 0 0 0-2.732-2.732c-1.79-.691-19.126-1.03-24.156.02a3.87 3.87 0 0 0-2.732 2.733c-.808 3.544-.869 11.206.02 14.83a3.87 3.87 0 0 0 2.732 2.732c3.544.815 20.393.93 24.156 0a3.87 3.87 0 0 0 2.732-2.733c.861-3.86.922-11.048-.02-14.85m-27.141 1.324h5.433m-2.717 11.986V25.586M20.78 5.5l-2.692 7.546L15.396 5.5m2.692 12.475v-4.929m10.894-3.603v6.668a1.847 1.847 0 1 0 3.693 0V9.443m0 6.668v1.847");
}
</style><path class="o54xpsb2y"/><path class="nny8riw1c"/>`,
		"fallback": "arcticons:youtube-alt-2",
	});
}

export default Component;
