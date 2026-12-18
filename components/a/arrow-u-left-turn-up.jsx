import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-48ktvxj.css';
import '../../css/w/wpbv_r_4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c-48ktvxj"/><path class="wpbv_r_4s"/></g>`,
		"fallback": "nodo:arrow-u-left-turn-up",
	});
}

export default Component;
