import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xobn6dpcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xobn6dpcp"/><line x1="8.75" x2="8.75" y1="3.16" y2="19.82"/><line x1="12" x2="12" y1="6.08" y2="15.42"/><line x1="15.25" x2="15.25" y1="6.73" y2="11.01"/></g>`,
		"fallback": "nodo:harp",
	});
}

export default Component;
