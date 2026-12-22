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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.ibifnac-r {
  d: path("M11.158 7.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-4.865 4.072a2.415 2.415 0 0 1 3.414 0l3 3l.048.042a.999.999 0 1 1-1.204 1.596a2 2 0 0 1-.258-.224l-3-3a.415.415 0 0 0-.586 0l-4 4a.999.999 0 1 1-1.414-1.414Zm8.696 5.706c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375l.001-.003a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375l-.001.003a1 1 0 0 1-2 0l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L14.986 19a1 1 0 0 1 0-2Z");
}

.st6z7bb2v {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v7.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.007 3.007 0 0 0-5.024 1.334a1 1 0 0 1-.231.416c-.188.203-.386.401-.661.476A3 3 0 0 0 12 18v.011c0 .793.314 1.553.875 2.114l.168.168A1 1 0 0 1 12.336 22H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="st6z7bb2v"/><path class="ibifnac-r"/></g>`,
		"fallback": "coolicons:image-sparkle-corner-bulk",
	});
}

export default Component;
