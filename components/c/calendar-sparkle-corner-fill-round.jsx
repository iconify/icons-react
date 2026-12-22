import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.usrahufik {
  fill: currentColor;
  d: path("M9 3v1h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0m3 15.011c0 .793.314 1.553.875 2.114l.168.168A1 1 0 0 1 12.336 22H8a5 5 0 0 1-5-5v-7h18v1.529a1 1 0 0 1-1.499.867a3 3 0 0 0-1.303-.395a3.005 3.005 0 0 0-3.097 2.209c-.076.275-.273.472-.476.66a1 1 0 0 1-.416.231A3 3 0 0 0 12 18Zm2.989-1.012c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375l.001-.003a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375l-.001.003a1 1 0 0 1-2 0l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L14.986 19a1 1 0 0 1 0-2Z");
}
</style><path class="usrahufik"/>`,
		"fallback": "coolicons:calendar-sparkle-corner-fill-round",
	});
}

export default Component;
