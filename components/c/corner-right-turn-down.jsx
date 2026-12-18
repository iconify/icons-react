import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xqy4knbef.css';
import '../../css/f/f1-84lx1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xqy4knbef"/><path class="f1-84lx1q"/></g>`,
		"fallback": "nodo:corner-right-turn-down",
	});
}

export default Component;
