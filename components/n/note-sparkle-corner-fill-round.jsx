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
		"content": `<style>.jxvzerk7k {
  fill: currentColor;
  d: path("M12 18v.011a2.94 2.94 0 0 0 .396 1.49A1 1 0 0 1 11.529 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3.529a1 1 0 0 1-1.499.867a3 3 0 0 0-1.303-.395a3.005 3.005 0 0 0-3.097 2.209c-.076.275-.273.472-.476.66a1 1 0 0 1-.416.231A3 3 0 0 0 12 18m2.989-1.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375l.001-.003a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375l-.001.003a1 1 0 0 1-2 0l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L14.986 19a1 1 0 0 1 0-2Z");
}
</style><path class="jxvzerk7k"/>`,
		"fallback": "coolicons:note-sparkle-corner-fill-round",
	});
}

export default Component;
