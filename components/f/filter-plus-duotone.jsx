import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ryksrnvda.css';
import '../../css/w/wopo3qbpi.css';
import '../../css/w/wpxdo-l-u.css';
import '../../css/m/mbiyqdbhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ryksrnvda"/><path class="wopo3qbpi"/><path class="wpxdo-l-u"/><path class="mbiyqdbhw"/></g>`,
		"fallback": "kineticons:filter-plus-duotone",
	});
}

export default Component;
