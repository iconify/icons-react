import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p90pa-l-f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t4gobb86i.css';
import '../../css/q/qbeah7bvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p90pa-l-f secondary"/><g class="dt0cm9dhy primary"><path class="t4gobb86i"/><path class="qbeah7bvh"/></g>`,
		"fallback": "iconaut:anthropic-duo",
	});
}

export default Component;
