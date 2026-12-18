import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/onj3pfmqf.css';
import '../../css/u/uwcbui_hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="onj3pfmqf"/><line x1="17" x2="17" y1="4" y2="19.5"/><path class="uwcbui_hk"/></g>`,
		"fallback": "nodo:text-vertical",
	});
}

export default Component;
