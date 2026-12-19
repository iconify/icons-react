import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xpryjabmk.css';
import '../../css/x/xl5pissig.css';
import '../../css/i/i3f1bqb8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xpryjabmk"/><path class="xl5pissig"/><path class="i3f1bqb8n"/></g>`,
		"fallback": "fmicon:brush-2-outline",
	});
}

export default Component;
