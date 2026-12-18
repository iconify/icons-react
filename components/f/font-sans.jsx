import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wi7d1t85f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wi7d1t85f"/><line x1="7.23" x2="16.77" y1="14" y2="14"/></g>`,
		"fallback": "nodo:font-sans",
	});
}

export default Component;
