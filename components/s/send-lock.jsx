import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f6n0k6bif.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f6n0k6bif"/><line x1="10.25" x2="14.5" y1="13.75" y2="9.5"/><path class="yd5prybti"/></g>`,
		"fallback": "nodo:send-lock",
	});
}

export default Component;
