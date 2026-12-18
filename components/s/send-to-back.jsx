import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mohiuw25v.css';
import '../../css/e/e-3vsebqp.css';
import '../../css/c/c_kjylotm.css';
import '../../css/x/xq809ubmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mohiuw25v"/><path class="e-3vsebqp"/><path class="c_kjylotm"/><line x1="7.5" x2="7.5" y1="5.25" y2="9.75"/><path class="xq809ubmo"/></g>`,
		"fallback": "nodo:send-to-back",
	});
}

export default Component;
