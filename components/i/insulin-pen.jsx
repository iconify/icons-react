import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn1iakibh.css';
import '../../css/u/up83nibrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zn1iakibh"/><path class="up83nibrp"/></g>`,
		"fallback": "nodo:insulin-pen",
	});
}

export default Component;
