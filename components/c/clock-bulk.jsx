import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qkaqfubvs.css';
import '../../css/q/qjdf7b4an.css';
import '../../css/j/jpydzubhy.css';
import '../../css/g/g3i0nxcqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qkaqfubvs"/><path class="qjdf7b4an"/><path class="jpydzubhy"/><path class="g3i0nxcqn"/></g>`,
		"fallback": "fmicon:clock-bulk",
	});
}

export default Component;
