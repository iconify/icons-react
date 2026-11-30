import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ypvkfgblx.css';
import '../../css/w/wp00pebcc.css';
import '../../css/l/l3tkrzbjz.css';
import '../../css/v/v8d0sx5wa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ypvkfgblx"/><path class="wp00pebcc"/><path class="l3tkrzbjz"/><path class="v8d0sx5wa"/><path class="ypvkfgblx"/></g>`,
		"fallback": "kineticons:watch-duotone",
	});
}

export default Component;
