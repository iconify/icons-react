import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eh7x5yb4x.css';
import '../../css/z/z62j22boa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eh7x5yb4x"/><path class="z62j22boa"/><line x1="12" x2="12" y1="17" y2="21"/></g>`,
		"fallback": "nodo:heart-hands",
	});
}

export default Component;
