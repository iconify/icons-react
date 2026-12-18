import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbvg6_6sa.css';
import '../../css/r/r394ld4ch.css';
import '../../css/x/xwmx7-bit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vbvg6_6sa"/><line x1="9.5" x2="14.5" y1="6" y2="6"/><rect class="r394ld4ch"/><path class="xwmx7-bit"/></g>`,
		"fallback": "nodo:gaming-chair",
	});
}

export default Component;
