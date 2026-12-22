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
		"content": `<style>.ejpptwh4j {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h3c.422-.001.838.087 1.223.26a.999.999 0 0 1 .116 1.765a7 7 0 0 0-1.855 1.653a7 7 0 0 0-1.138 2.128a7 7 0 0 0-.35 2.389c.022.834.194 1.657.508 2.43A.998.998 0 0 1 10.577 22H5a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3h3v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M13 18a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m-7-1v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m3 1a1 1 0 0 0 1-1v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 .993 1Zm6 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="ejpptwh4j"/>`,
		"fallback": "coolicons:agent-clock-corner-fill",
	});
}

export default Component;
