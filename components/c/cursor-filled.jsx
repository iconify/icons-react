import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v34tvab6u.css';
import '../../css/u/ufbg-uj0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v34tvab6u"/><path class="ufbg-uj0u"/></g>`,
		"fallback": "kineticons:cursor-filled",
	});
}

export default Component;
