import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/unw85dbbh.css';
import '../../css/z/zg2k630th.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="unw85dbbh"/><path class="zg2k630th"/></g>`,
		"fallback": "nodo:mango",
	});
}

export default Component;
