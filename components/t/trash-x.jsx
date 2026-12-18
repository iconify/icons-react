import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/db6ghhbfm.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="6.5" y2="6.5"/><path class="db6ghhbfm"/><line x1="10" x2="10" y1="11" y2="16.5"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:trash-x",
	});
}

export default Component;
