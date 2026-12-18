import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zm5nlnore.css';
import '../../css/x/x3hnvyrmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zm5nlnore"/><path class="x3hnvyrmc"/></g>`,
		"fallback": "nodo:cache-x",
	});
}

export default Component;
