import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/sn0131gve.css';
import '../../css/q/q7aq26bsy.css';
import '../../css/n/nx7-cfu7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="sn0131gve"/><path class="q7aq26bsy"/><path class="nx7-cfu7w"/></g>`,
		"fallback": "kineticons:mop-duotone",
	});
}

export default Component;
