import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qnqkidcxq.css';
import '../../css/c/c3te7g3_x.css';
import '../../css/l/l5tktsbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qnqkidcxq"/><path class="c3te7g3_x"/><rect class="l5tktsbof"/></g>`,
		"fallback": "nodo:paint-roller",
	});
}

export default Component;
