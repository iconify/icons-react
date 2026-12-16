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
		"content": `<style>.feb62y7zn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.368 32.027h-2.36V36.5l-3.254-4.473V36.5L6.5 32.027V36.5m8.082-2.237h-1.573m8.326-2.236zc.652 0 1.18.528 1.18 1.18v2.113a1.18 1.18 0 1 1-2.36 0v-2.114c0-.651.528-1.18 1.18-1.18m-2.59 3.356c-.234.873-.934 1.304-1.528 1.042c-.71-.314-1.007-1.148-1.007-2.16s.455-1.918 1.007-2.161c.594-.262 1.22.165 1.528 1.042c.229.553-.453.872-.634.56");
}

.z25vgqb9i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.5 15.75c0 .564-1.188 1.373-2 1.155M23 10.75c-3.167 0-6 2.477-6 5.5c0-3.019-2.447-5.5-5.5-5.5s-5 2.929-5 5v14.5h12s-1.5-4.212-1.5-10c0-.828.672-1.5 1.5-1.5s1.286.7 1.5 1.5c2.16 8.06 5.177 17 15 17c3.104 0 5.678-1.085 8.5-3.907c-14.645 0-9.916-22.593-20.5-22.593M9.755 34.71h1.952");
}
</style><path class="z25vgqb9i"/><path class="feb62y7zn"/>`,
		"fallback": "arcticons:nafco",
	});
}

export default Component;
