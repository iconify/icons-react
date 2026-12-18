import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqju40boj.css';
import '../../css/n/nzym2pdoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jqju40boj"/><line x1="3" x2="21" y1="10.5" y2="10.5"/><path class="nzym2pdoq"/></g>`,
		"fallback": "nodo:cash-box",
	});
}

export default Component;
