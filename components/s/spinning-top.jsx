import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w_ydivxhx.css';
import '../../css/n/ndyd_sqle.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w_ydivxhx"/><line x1="12" x2="12" y1="2.75" y2="6.75"/><path class="ndyd_sqle"/></g>`,
		"fallback": "nodo:spinning-top",
	});
}

export default Component;
