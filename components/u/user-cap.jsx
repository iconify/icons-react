import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qeu70w-ga.css';
import '../../css/j/jp6xyabyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qeu70w-ga"/><line x1="16.5" x2="20" y1="8" y2="8"/><path class="jp6xyabyy"/></g>`,
		"fallback": "nodo:user-cap",
	});
}

export default Component;
