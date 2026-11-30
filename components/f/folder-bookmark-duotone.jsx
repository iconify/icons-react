import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ki-1m4b1n.css';
import '../../css/s/s-tz45bfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ki-1m4b1n"/><path class="s-tz45bfz"/><path class="ki-1m4b1n"/></g>`,
		"fallback": "kineticons:folder-bookmark-duotone",
	});
}

export default Component;
