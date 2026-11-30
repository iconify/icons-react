import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jisvhj4if.css';
import '../../css/g/gtu_1ohfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jisvhj4if"/><path class="gtu_1ohfw"/></g>`,
		"fallback": "kineticons:close-duotone",
	});
}

export default Component;
