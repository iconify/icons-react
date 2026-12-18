import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/ql1spvjlx.css';
import '../../css/i/iodf7b1vu.css';
import '../../css/l/lm0a997kn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ql1spvjlx"/><path class="iodf7b1vu"/><line x1="15" x2="21.25" y1="12" y2="12"/><path class="lm0a997kn"/></g>`,
		"fallback": "nodo:clock-out",
	});
}

export default Component;
