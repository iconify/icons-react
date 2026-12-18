import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebpr96rdy.css';
import '../../css/q/qy61aob5q.css';
import '../../css/u/uphg70bzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ebpr96rdy"/><circle class="qy61aob5q"/><line x1="15.75" x2="14.5" y1="12" y2="10.75"/><path class="uphg70bzb"/></g>`,
		"fallback": "nodo:audio-interface",
	});
}

export default Component;
