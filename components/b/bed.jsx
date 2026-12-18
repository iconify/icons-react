import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oek49r9ow.css';
import '../../css/k/k78ywd-qs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="3" y1="5.5" y2="19.5"/><path class="oek49r9ow"/><circle class="k78ywd-qs"/></g>`,
		"fallback": "nodo:bed",
	});
}

export default Component;
