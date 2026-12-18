import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ea1zrba9u.css';
import '../../css/q/qrrgnxb_v.css';
import '../../css/w/w4qigtxsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ea1zrba9u"/><path class="qrrgnxb_v"/><path class="w4qigtxsc"/></g>`,
		"fallback": "nodo:makeup-brush",
	});
}

export default Component;
