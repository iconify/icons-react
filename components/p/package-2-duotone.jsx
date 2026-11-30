import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f3pjwobct.css';
import '../../css/f/fnf6pdbdu.css';
import '../../css/c/czhtmcz8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f3pjwobct"/><path class="fnf6pdbdu"/><path class="f3pjwobct"/><path class="czhtmcz8k"/></g>`,
		"fallback": "kineticons:package-2-duotone",
	});
}

export default Component;
