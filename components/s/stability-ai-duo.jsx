import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzmt7vbsi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oeo_9mbue.css';
import '../../css/m/m5ldgh93o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzmt7vbsi secondary"/><g class="dt0cm9dhy primary"><path class="oeo_9mbue"/><path class="m5ldgh93o"/></g>`,
		"fallback": "iconaut:stability-ai-duo",
	});
}

export default Component;
