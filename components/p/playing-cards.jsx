import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t93djpbxh.css';
import '../../css/l/ll0f1-b-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t93djpbxh"/><path class="ll0f1-b-p"/></g>`,
		"fallback": "nodo:playing-cards",
	});
}

export default Component;
