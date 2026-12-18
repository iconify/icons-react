import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jj35v4lon.css';
import '../../css/y/y1y3arbkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jj35v4lon"/><path class="y1y3arbkh"/></g>`,
		"fallback": "nodo:tornado",
	});
}

export default Component;
