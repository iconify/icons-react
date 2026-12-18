import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-u1ikbnw.css';
import '../../css/a/apppntr_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="w-u1ikbnw"/><path class="apppntr_r"/></g>`,
		"fallback": "nodo:audio-player",
	});
}

export default Component;
