import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgtugy56o.css';
import '../../css/e/e4wo88bmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgtugy56o"/><path class="e4wo88bmo"/></g>`,
		"fallback": "kineticons:droplet-filled",
	});
}

export default Component;
