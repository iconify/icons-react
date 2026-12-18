import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xr83qobom.css';
import '../../css/t/tvujt6bwb.css';
import '../../css/z/z3sqs19vv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xr83qobom"/><path class="tvujt6bwb"/><line x1="12.25" x2="16.5" y1="17" y2="13"/><line x1="16.5" x2="16.5" y1="3.25" y2="15"/><path class="z3sqs19vv"/></g>`,
		"fallback": "nodo:tour-guide",
	});
}

export default Component;
