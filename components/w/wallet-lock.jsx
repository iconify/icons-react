import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rix5_bb0l.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rix5_bb0l"/><path class="yd5prybti"/></g>`,
		"fallback": "nodo:wallet-lock",
	});
}

export default Component;
