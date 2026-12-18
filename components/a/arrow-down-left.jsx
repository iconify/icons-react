import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1yjm6b3w.css';
import '../../css/g/g2q7mvbfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1yjm6b3w"/><path class="g2q7mvbfe"/></g>`,
		"fallback": "biskit:arrow-down-left",
	});
}

export default Component;
