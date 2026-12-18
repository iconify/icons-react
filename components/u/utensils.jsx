import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lejc5nbfx.css';
import '../../css/j/jucxtr5eb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lejc5nbfx"/><line x1="8.5" x2="8.5" y1="3" y2="21"/><path class="jucxtr5eb"/></g>`,
		"fallback": "nodo:utensils",
	});
}

export default Component;
