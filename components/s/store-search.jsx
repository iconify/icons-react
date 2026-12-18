import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0dgs6bef.css';
import '../../css/s/s8d8nbcnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o0dgs6bef"/><path class="s8d8nbcnr"/></g>`,
		"fallback": "nodo:store-search",
	});
}

export default Component;
