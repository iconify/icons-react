import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpp0g_bjf.css';
import '../../css/q/qbycclbzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hpp0g_bjf"/><line x1="6.5" x2="17.5" y1="7" y2="7"/><path class="qbycclbzz"/></g>`,
		"fallback": "nodo:soda-can",
	});
}

export default Component;
