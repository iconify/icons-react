import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vognxi5hq.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/i/iais-4btu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vognxi5hq"/><path class="ik_uxnbab"/><path class="iais-4btu"/></g>`,
		"fallback": "kineticons:search-lens-filled",
	});
}

export default Component;
