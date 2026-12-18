import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wkwjq7bgo.css';
import '../../css/o/oyocw9bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wkwjq7bgo"/><path class="oyocw9bsz"/></g>`,
		"fallback": "nodo:reply",
	});
}

export default Component;
