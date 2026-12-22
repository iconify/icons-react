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
		"content": `<style>.bx68fmb8a {
  fill: currentColor;
  d: path("m20.586 4l-6 6H9.414l-6-6Zm-4.879 7.707L22 5.414v6.922a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.007 3.007 0 0 0-5.024 1.334a1 1 0 0 1-.231.416c-.188.203-.386.401-.661.476A3 3 0 0 0 12 18v.011a3 3 0 0 0 .09.74A1 1 0 0 1 11.121 20H3a1 1 0 0 1-1-1V5.414l6.293 6.293A1 1 0 0 0 9 12h6a1 1 0 0 0 .707-.293m-.718 5.292c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375l.001-.003a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375l-.001.003a1 1 0 0 1-2 0l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L14.986 19a1 1 0 0 1 0-2Z");
}
</style><path class="bx68fmb8a"/>`,
		"fallback": "coolicons:mail-sparkle-corner-fill-sharp",
	});
}

export default Component;
