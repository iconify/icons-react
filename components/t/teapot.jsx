import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w_nx4vmtn.css';
import '../../css/f/f3vs9u1xr.css';
import '../../css/h/hpr52o2fi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w_nx4vmtn"/><circle class="f3vs9u1xr"/><path class="hpr52o2fi"/></g>`,
		"fallback": "nodo:teapot",
	});
}

export default Component;
