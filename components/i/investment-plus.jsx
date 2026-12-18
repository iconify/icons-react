import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a615a3bzn.css';
import '../../css/q/q4l26ubom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a615a3bzn"/><line x1="12" x2="12" y1="13" y2="9.5"/><path class="q4l26ubom"/></g>`,
		"fallback": "nodo:investment-plus",
	});
}

export default Component;
