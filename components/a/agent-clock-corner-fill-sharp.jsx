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
		"content": `<style>.qgbri9bef {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h4.113a1 1 0 0 1 .486 1.874a6.9 6.9 0 0 0-1.975 1.631a7 7 0 0 0-1.229 2.159a7 7 0 0 0-.401 2.452c.013.861.186 1.712.51 2.509A.998.998 0 0 1 10.577 22H3a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h5v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M13 18a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m-7-1v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m3 1a1 1 0 0 0 1-1v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 .993 1Zm6 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="qgbri9bef"/>`,
		"fallback": "coolicons:agent-clock-corner-fill-sharp",
	});
}

export default Component;
