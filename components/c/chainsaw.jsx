import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yjs8f5b1j.css';
import '../../css/u/usgruy7bj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yjs8f5b1j"/><path class="usgruy7bj"/></g>`,
		"fallback": "nodo:chainsaw",
	});
}

export default Component;
