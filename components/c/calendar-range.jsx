import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxb3hvbsw.css';
import '../../css/z/z0aqq717g.css';
import '../../css/t/t6gapgy7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pxb3hvbsw"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><circle class="z0aqq717g"/><circle class="t6gapgy7t"/><line x1="9" x2="15" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:calendar-range",
	});
}

export default Component;
