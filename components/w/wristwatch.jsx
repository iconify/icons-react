import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfpt48slt.css';
import '../../css/u/u4sv14b-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="pfpt48slt"/><path class="u4sv14b-b"/><line x1="17.75" x2="19.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:wristwatch",
	});
}

export default Component;
