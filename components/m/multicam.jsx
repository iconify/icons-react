import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wl-e4fepr.css';
import '../../css/i/im74yxbvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wl-e4fepr"/><path class="im74yxbvj"/></g>`,
		"fallback": "nodo:multicam",
	});
}

export default Component;
