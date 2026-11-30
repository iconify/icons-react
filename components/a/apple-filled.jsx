import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pf69p7bgo.css';
import '../../css/i/ihr-8rz9p.css';
import '../../css/w/wj1sciq_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pf69p7bgo"/><path class="ihr-8rz9p"/><path class="wj1sciq_w"/></g>`,
		"fallback": "kineticons:apple-filled",
	});
}

export default Component;
