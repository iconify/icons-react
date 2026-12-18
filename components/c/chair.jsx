import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iyno36b7t.css';
import '../../css/p/ptmnl5qql.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="iyno36b7t"/><path class="ptmnl5qql"/><line x1="6.5" x2="6.5" y1="15.5" y2="21"/><line x1="17.5" x2="17.5" y1="15.5" y2="21"/></g>`,
		"fallback": "nodo:chair",
	});
}

export default Component;
