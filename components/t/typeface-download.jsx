import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ry14yfbmt.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ry14yfbmt"/><line x1="4.2" x2="10.8" y1="15" y2="15"/><path class="w169wwp-q"/></g>`,
		"fallback": "nodo:typeface-download",
	});
}

export default Component;
