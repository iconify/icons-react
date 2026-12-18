import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgmkc7bjn.css';
import '../../css/y/yx_tvvbhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zgmkc7bjn"/><path class="yx_tvvbhz"/></g>`,
		"fallback": "nodo:beta",
	});
}

export default Component;
