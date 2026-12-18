import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h08um5bwm.css';
import '../../css/q/qh2po0olh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h08um5bwm"/><path class="qh2po0olh"/></g>`,
		"fallback": "biskit:ufo",
	});
}

export default Component;
