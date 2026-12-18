import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/up854cahs.css';
import '../../css/t/t4yv9_bez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="up854cahs"/><path class="t4yv9_bez"/></g>`,
		"fallback": "nodo:cache",
	});
}

export default Component;
