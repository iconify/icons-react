import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tom9ek2iu.css';
import '../../css/v/vjfuixwyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tom9ek2iu"/><path class="vjfuixwyx"/></g>`,
		"fallback": "nodo:peacock",
	});
}

export default Component;
