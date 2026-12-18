import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxb3hvbsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pxb3hvbsw"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><line x1="6.5" x2="7.5" y1="13.75" y2="13.75"/><line x1="10" x2="17.5" y1="13.75" y2="13.75"/><line x1="6.5" x2="7.5" y1="17.25" y2="17.25"/><line x1="10" x2="15" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:calendar-list",
	});
}

export default Component;
