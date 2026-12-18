import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8u677zmh.css';
import '../../css/s/slplev_xx.css';
import '../../css/y/ysdx3l7-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u8u677zmh"/><path class="slplev_xx"/><path class="ysdx3l7-q"/></g>`,
		"fallback": "nodo:bowl",
	});
}

export default Component;
