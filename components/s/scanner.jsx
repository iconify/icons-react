import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4drxp1qh.css';
import '../../css/j/j_6im2_-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k4drxp1qh"/><path class="j_6im2_-k"/></g>`,
		"fallback": "biskit:scanner",
	});
}

export default Component;
