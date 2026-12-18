import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtqlqxbvg.css';
import '../../css/i/ir6s3xbhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jtqlqxbvg"/><line x1="3.5" x2="14.5" y1="12" y2="12"/><path class="ir6s3xbhn"/></g>`,
		"fallback": "nodo:log-in",
	});
}

export default Component;
