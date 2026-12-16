import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qmoauxbgc.css';
import '../../css/h/h600yxbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qmoauxbgc secondary"/><path class="h600yxbis primary"/></g>`,
		"fallback": "iconaut:folder-record-duotone",
	});
}

export default Component;
