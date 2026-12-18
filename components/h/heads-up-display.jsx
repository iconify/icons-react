import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zq3k39gev.css';
import '../../css/n/n2f6f330w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zq3k39gev"/><path class="n2f6f330w"/><line x1="4" x2="20" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:heads-up-display",
	});
}

export default Component;
