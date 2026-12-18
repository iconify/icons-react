import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e4x8k5bwb.css';
import '../../css/q/qzn2qt_7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="e4x8k5bwb"/><path class="qzn2qt_7v"/><line x1="2.75" x2="21.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:tennis-court",
	});
}

export default Component;
