import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zgago0byv.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ng8n6ybcr.css';
import '../../css/y/ygbs7gbiy.css';
import '../../css/o/o4s0i-bov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary zgago0byv"/><g class="dt0cm9dhy primary"><path class="ng8n6ybcr"/><path class="ygbs7gbiy"/><path class="o4s0i-bov"/></g>`,
		"fallback": "iconaut:history-pause-duo",
	});
}

export default Component;
