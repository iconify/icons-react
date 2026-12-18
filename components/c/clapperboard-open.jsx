import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qd0lm4y_a.css';
import '../../css/o/o6_2hwvrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qd0lm4y_a"/><path class="o6_2hwvrr"/></g>`,
		"fallback": "biskit:clapperboard-open",
	});
}

export default Component;
