import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4ljskb1i.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f4ljskb1i"/><line x1="10.5" x2="13.5" y1="7.5" y2="7.5"/><path class="yd5prybti"/></g>`,
		"fallback": "nodo:file-cabinet-lock",
	});
}

export default Component;
