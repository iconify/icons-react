import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s6fawxb2u.css';
import '../../css/v/v-o1ahbfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s6fawxb2u"/><line x1="3" x2="21" y1="15.5" y2="15.5"/><path class="v-o1ahbfy"/></g>`,
		"fallback": "nodo:curling-stone",
	});
}

export default Component;
