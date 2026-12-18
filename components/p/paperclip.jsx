import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-yvj9l3a.css';
import '../../css/h/htpbtxbks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j-yvj9l3a"/><path class="htpbtxbks"/></g>`,
		"fallback": "nodo:paperclip",
	});
}

export default Component;
