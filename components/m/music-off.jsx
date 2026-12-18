import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lu-66ebzq.css';
import '../../css/n/njjxklfjm.css';
import '../../css/y/ytrq-3b1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lu-66ebzq"/><circle class="njjxklfjm"/><path class="ytrq-3b1n"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:music-off",
	});
}

export default Component;
