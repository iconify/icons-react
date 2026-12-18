import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dw6ij910l.css';
import '../../css/q/qa_to02bj.css';
import '../../css/h/h-nmf9_vl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dw6ij910l"/><path class="qa_to02bj"/><rect class="h-nmf9_vl"/></g>`,
		"fallback": "nodo:handbag",
	});
}

export default Component;
