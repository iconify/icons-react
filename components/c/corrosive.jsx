import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/onk8rbczs.css';
import '../../css/b/b5_1x_b_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="onk8rbczs"/><path class="b5_1x_b_v"/></g>`,
		"fallback": "nodo:corrosive",
	});
}

export default Component;
