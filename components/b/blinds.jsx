import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="3" x2="21" y1="7.25" y2="7.25"/><line x1="3" x2="21" y1="10.75" y2="10.75"/><line x1="3" x2="21" y1="14.25" y2="14.25"/><line x1="16.5" x2="16.5" y1="14.25" y2="18"/></g>`,
		"fallback": "nodo:blinds",
	});
}

export default Component;
