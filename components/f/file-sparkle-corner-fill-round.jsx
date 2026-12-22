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
		"content": `<style>.qkxlg0b2a {
  fill: currentColor;
  d: path("M12 18v.011c0 .793.314 1.553.875 2.114l.168.168A1 1 0 0 1 12.336 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2.121a1 1 0 0 1-1.249.969a2.98 2.98 0 0 0-2.26.312a3 3 0 0 0-1.39 1.808c-.076.275-.273.472-.476.66a1 1 0 0 1-.416.231A3 3 0 0 0 12 18m1-12a2 2 0 0 0 2 2h2l-4-4Zm1.989 10.999c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375l.001-.003a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375l-.001.003a1 1 0 0 1-2 0l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L14.986 19a1 1 0 0 1 0-2Z");
}
</style><path class="qkxlg0b2a"/>`,
		"fallback": "coolicons:file-sparkle-corner-fill-round",
	});
}

export default Component;
