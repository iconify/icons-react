import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ihjvkjigb.css';
import '../../css/d/d82y3dphc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ihjvkjigb"/><path class="d82y3dphc"/></g>`,
		"fallback": "kineticons:shape-unite-filled",
	});
}

export default Component;
