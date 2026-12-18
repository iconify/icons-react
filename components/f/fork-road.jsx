import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p0rdd0mwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p0rdd0mwa"/><line x1="12" x2="12" y1="16.5" y2="20.5"/></g>`,
		"fallback": "nodo:fork-road",
	});
}

export default Component;
