import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fycp7t42d.css';
import '../../css/n/n-s6jxbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fycp7t42d"/><path class="n-s6jxbjk"/></g>`,
		"fallback": "kineticons:pound-sterling",
	});
}

export default Component;
